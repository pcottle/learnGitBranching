var Collections = require('../models/collections');
var CommitCollection = Collections.CommitCollection;
var BranchCollection = Collections.BranchCollection;
var TagCollection = Collections.TagCollection;
var EventBaton = require('../util/eventBaton').EventBaton;

var GitVisuals = require('../visuals').GitVisuals;

// Simple event emitter for customEvents
function createEventEmitter() {
  var events = {};
  return {
    on: function (eventName, callback, context) {
      if (!events[eventName]) events[eventName] = [];
      events[eventName].push({ callback, context: context || this });
    },
    off: function (eventName, callback) {
      if (!events[eventName]) return;
      if (!callback) {
        events[eventName] = [];
      } else {
        events[eventName] = events[eventName].filter(l => l.callback !== callback);
      }
    },
    trigger: function (eventName, ...args) {
      var listeners = events[eventName];
      if (listeners) listeners.forEach(l => l.callback.apply(l.context, args));
    }
  };
}

class Visualization {
  constructor(options = {}) {
    this._events = {};
    this.attributes = {};
    options = options || {};
    this.options = options;
    this.customEvents = createEventEmitter();
    this.containerElement = options.containerElement;
    this.parentVis = options.parentVis || null;
    this.panOffset = options.panOffset ?
      { x: options.panOffset.x, y: options.panOffset.y } :
      { x: 0, y: 0 };
    this._panState = null;
    this._panAnimationFrame = null;
    this._dragRafFrame = null;
    this._pendingDragPan = null;
    this._cachedDragBounds = null;
    this._suppressContextMenu = false;
    this._suppressContextMenuTimer = null;
    this._previousBodyCursor = '';
    this._previousBodyUserSelect = '';
    this._panHandlers = null;

    // Set up el and $el similar to Backbone.View
    this.el = options.el || document.body;
    this.$el = $(this.el);

    var _this = this;
    // we want to add our canvas somewhere
    var container = options.containerElement || $('#canvasHolder')[0];
    new Raphael(container, 200, 200, function () {
      // raphael calls with paper as this for some inane reason...
      var paper = this;
      // use process.nextTick to go from sync to async
      process.nextTick(function () {
        _this.paperInitialize(paper, options);
      });
    });
  }

  get(key) {
    return this.attributes[key];
  }

  set(key, value) {
    if (typeof key === 'object') {
      Object.assign(this.attributes, key);
    } else {
      this.attributes[key] = value;
    }
    return this;
  }

  on(eventName, callback, context) {
    if (!this._events[eventName]) this._events[eventName] = [];
    this._events[eventName].push({ callback, context: context || this });
  }

  trigger(eventName, ...args) {
    var listeners = this._events[eventName];
    if (listeners) listeners.forEach(l => l.callback.apply(l.context, args));
  }

  paperInitialize(paper, options) {
    this.treeString = options.treeString;
    this.paper = paper;

    var Main = require('../app');
    // if we don't want to receive keyboard input (directly),
    // make a new event baton so git engine steals something that no one
    // is broadcasting to
    this.eventBaton = (options.noKeyboardInput) ?
      new EventBaton({ noInput: true }) :
      Main.getEventBaton();

    this.commitCollection = new CommitCollection();
    this.branchCollection = new BranchCollection();
    this.tagCollection = new TagCollection();

    this.gitVisuals = new GitVisuals({
      commitCollection: this.commitCollection,
      branchCollection: this.branchCollection,
      tagCollection: this.tagCollection,
      paper: this.paper,
      noClick: this.options.noClick,
      isGoalVis: this.options.isGoalVis,
      smallCanvas: this.options.smallCanvas,
      visualization: this
    });

    var GitEngine = require('../git').GitEngine;
    this.gitEngine = new GitEngine({
      collection: this.commitCollection,
      branches: this.branchCollection,
      tags: this.tagCollection,
      gitVisuals: this.gitVisuals,
      eventBaton: this.eventBaton
    });
    this.gitEngine.init();
    this.gitVisuals.assignGitEngine(this.gitEngine);

    this.myResize();
    this.initPanHandlers();

    $(window).on('resize', () => this.myResize());

    // If the visualization is within a draggable container, we need to update the
    // position whenever the container is moved.
    this.$el.parents('.ui-draggable').on('drag', function (event, ui) {
      this.customEvents.trigger('drag', event, ui);
      this.myResize();
    }.bind(this));

    this.gitVisuals.drawTreeFirstTime();
    if (this.treeString) {
      this.gitEngine.loadTreeFromString(this.treeString);
    }
    if (this.options.zIndex) {
      this.setTreeIndex(this.options.zIndex);
    }

    this.shown = false;
    this.setTreeOpacity(0);
    // reflow needed. Opt-in clone levels start with clonePending set on the
    // local engine and keep the local repo hidden until `git clone` reveals
    // it (see GitEngine#cloneFromOrigin); the origin visualization fades
    // itself in independently via its own paperInitialize, unaffected.
    if (!this.gitEngine.clonePending) {
      process.nextTick(this.fadeTreeIn.bind(this));
    }

    this.customEvents.trigger('gitEngineReady');
    this.customEvents.trigger('paperReady');
  }

  clearOrigin() {
    delete this.originVis;
  }

  makeOrigin(options) {
    // oh god, here we go. We basically do a bizarre form of composition here,
    // where this visualization actually contains another one of itself.
    this.originVis = new Visualization(Object.assign(
      {},
      // copy all of our options over, except...
      this.options,
      {
        // never accept keyboard input or clicks
        noKeyboardInput: true,
        noClick: true,
        treeString: options.treeString,
        parentVis: this,
        panOffset: { x: this.panOffset.x, y: this.panOffset.y }
      }
    ));
    // if the z index is set on ours, carry that over
    this.originVis.customEvents.on('paperReady', function () {
      var value = $(this.paper.canvas).css('z-index');
      this.originVis.setTreeIndex(value);
    }.bind(this));

    // return the newly created visualization which will soon have a git engine
    return this.originVis;
  }

  originToo(methodToCall, args) {
    if (!this.originVis) {
      return;
    }
    var callMethod = function () {
      this.originVis[methodToCall].apply(this.originVis, args);
    }.bind(this);

    if (this.originVis.paper) {
      callMethod();
      return;
    }
    // this is tricky -- sometimes we already have paper initialized but
    // our origin vis does not (since we kill that on every reset).
    // in this case lets bind to the custom event on paper ready
    this.originVis.customEvents.on('paperReady', callMethod);
  }

  setTreeIndex(level) {
    $(this.paper.canvas).css('z-index', level);
    this.originToo('setTreeIndex', arguments);
  }

  setTreeOpacity(level) {
    if (level === 0) {
      this.shown = false;
    }

    $(this.paper.canvas).css('opacity', level);
    this.originToo('setTreeOpacity', arguments);
  }

  getAnimationTime() { return 300; }

  fadeTreeIn() {
    this.shown = true;
    if (!this.paper) {
      return;
    }
    $(this.paper.canvas).animate({ opacity: 1 }, this.getAnimationTime());

    this.originToo('fadeTreeIn', arguments);
  }

  fadeTreeOut() {
    this.shown = false;
    if (this.paper && this.paper.canvas) {
      $(this.paper.canvas).animate({ opacity: 0 }, this.getAnimationTime());
    }
    this.originToo('fadeTreeOut', arguments);
  }

  hide() {
    this.fadeTreeOut();
    // remove click handlers by toggling visibility
    setTimeout(function () {
      $(this.paper.canvas).css('visibility', 'hidden');
    }.bind(this), this.getAnimationTime());
    this.originToo('hide', arguments);
  }

  show() {
    $(this.paper.canvas).css('visibility', 'visible');
    setTimeout(this.fadeTreeIn.bind(this), 10);
    this.originToo('show', arguments);
    this.myResize();
  }

  showHarsh() {
    $(this.paper.canvas).css('visibility', 'visible');
    // keep a clonePending local repo hidden even when a container (e.g.
    // GitDemonstrationView) forces itself fully visible; cloneFromOrigin()
    // reveals it once `git clone` actually runs
    if (!this.gitEngine.clonePending) {
      this.setTreeOpacity(1);
    }
    this.originToo('showHarsh', arguments);
    this.myResize();
  }

  resetFromThisTreeNow(treeString) {
    this.treeString = treeString;
    // do the same but for origin tree string
    var oTree = this.getOriginInTreeString(treeString);
    if (oTree) {
      var oTreeString = this.gitEngine.printTree(oTree);
      this.originToo('resetFromThisTreeNow', [oTreeString]);
    }
  }

  getOriginInTreeString(treeString) {
    var tree = JSON.parse(unescape(treeString));
    return tree.originTree;
  }

  reset(tree) {
    var treeString = tree || this.treeString;
    this.setTreeOpacity(0);
    if (treeString) {
      this.gitEngine.loadTreeFromString(treeString);
    } else {
      this.gitEngine.defaultInit();
    }
    // level reset / undo can restore a clonePending snapshot (e.g. resetting
    // back to before `git clone` ran); keep the local repo hidden in that
    // case, same as the initial load in paperInitialize()
    if (!this.gitEngine.clonePending) {
      this.fadeTreeIn();
    }

    if (this.originVis) {
      if (treeString) {
        var oTree = this.getOriginInTreeString(treeString);
        this.originToo('reset', [JSON.stringify(oTree)]);
      } else {
        // easy
        this.originToo('reset', arguments);
      }
    }
  }

  getGraphBounds() {
    var mergeBounds = function (a, b) {
      if (!a) return b;
      if (!b) return a;
      var minX = Math.min(a.x, b.x);
      var minY = Math.min(a.y, b.y);
      var maxX = Math.max(a.x + a.width, b.x + b.width);
      var maxY = Math.max(a.y + a.height, b.y + b.height);
      return {
        x: minX,
        y: minY,
        width: maxX - minX,
        height: maxY - minY
      };
    };

    var readBounds = function (vis) {
      if (!vis || !vis.paper || !vis.paper.canvas) {
        return null;
      }
      var canvas = vis.paper.canvas;
      if (typeof canvas.getBBox !== 'function') {
        return null;
      }
      try {
        var bbox = canvas.getBBox();
        if (!bbox || (bbox.width === 0 && bbox.height === 0)) {
          return null;
        }
        return bbox;
      } catch (e) {
        return null;
      }
    };

    return mergeBounds(readBounds(this), readBounds(this.originVis));
  }

  clampPanOffset(x, y, precomputedBounds) {
    if (!this.paper || !this.paper.width || !this.paper.height) {
      return { x: x, y: y };
    }

    var bounds = precomputedBounds || this.getGraphBounds();
    if (!bounds) {
      return { x: x, y: y };
    }

    var EDGE_PADDING = 4;
    var left = bounds.x - EDGE_PADDING;
    var top = bounds.y - EDGE_PADDING;
    var right = bounds.x + bounds.width + EDGE_PADDING;
    var bottom = bounds.y + bounds.height + EDGE_PADDING;

    var clampAxis = function (value, minBound, maxBound) {
      if (minBound <= maxBound) {
        return Math.max(minBound, Math.min(maxBound, value));
      }
      // Graph is larger than viewport: prevent dragging empty space past edges
      return Math.max(maxBound, Math.min(minBound, value));
    };

    return {
      x: clampAxis(x, -left, this.paper.width - right),
      y: clampAxis(y, -top, this.paper.height - bottom)
    };
  }

  cancelPanAnimation() {
    if (this.parentVis) {
      this.parentVis.cancelPanAnimation();
      return;
    }
    var cancelRAF = (typeof window !== 'undefined' && window.cancelAnimationFrame) ?
      window.cancelAnimationFrame.bind(window) : null;
    if (this._panAnimationFrame !== null) {
      if (cancelRAF) {
        cancelRAF(this._panAnimationFrame);
      }
      this._panAnimationFrame = null;
    }
    if (this._dragRafFrame !== null) {
      if (cancelRAF) {
        cancelRAF(this._dragRafFrame);
      }
      this._dragRafFrame = null;
    }
    this._pendingDragPan = null;
  }

  setPanOffset(x, y, fromParent, precomputedBounds) {
    if (this.parentVis && !fromParent) {
      this.parentVis.setPanOffset(x, y, false, precomputedBounds);
      return;
    }

    var next = fromParent ? { x: x, y: y } : this.clampPanOffset(x, y, precomputedBounds);
    this.panOffset = next;
    this.applyViewBox();
    this.originToo('setPanOffset', [next.x, next.y, true]);
  }

  resetPanOffset() {
    if (this.parentVis) {
      this.parentVis.resetPanOffset();
      return;
    }

    this.cancelPanAnimation();

    var startX = this.panOffset.x;
    var startY = this.panOffset.y;
    if (startX === 0 && startY === 0) {
      return;
    }

    var requestRAF = (typeof window !== 'undefined' && window.requestAnimationFrame) ?
      window.requestAnimationFrame.bind(window) : null;
    if (!requestRAF) {
      this.setPanOffset(0, 0);
      return;
    }

    var DURATION_MS = 280;
    var startTime = null;
    var _this = this;

    var step = function (now) {
      var currentTime = (typeof now === 'number') ? now :
        ((typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now());
      if (startTime === null) {
        startTime = currentTime;
      }
      var elapsed = currentTime - startTime;
      var t = Math.min(1, Math.max(0, elapsed / DURATION_MS));
      // Smooth ease-out cubic deceleration
      var eased = 1 - Math.pow(1 - t, 3);

      var nextX = startX * (1 - eased);
      var nextY = startY * (1 - eased);

      if (t >= 1) {
        _this._panAnimationFrame = null;
        _this.setPanOffset(0, 0);
        return;
      }

      _this.setPanOffset(nextX, nextY);
      _this._panAnimationFrame = requestRAF(step);
    };

    this._panAnimationFrame = requestRAF(step);
  }

  applyViewBox() {
    if (!this.paper || !this.paper.canvas) {
      return;
    }
    var width = this.paper.width;
    var height = this.paper.height;
    if (!width || !height) {
      return;
    }
    // Update the SVG viewBox directly rather than calling Raphael's setViewBox,
    // which loops over every element on each frame to rewrite stroke-width.
    // Because width/height match the paper size (1:1 pan, no zoom), updating
    // viewBox is O(1) and keeps the SVG clipped to its container.
    this.paper.canvas.setAttribute(
      'viewBox',
      (-this.panOffset.x) + ' ' + (-this.panOffset.y) + ' ' + width + ' ' + height
    );
  }

  initPanHandlers() {
    if (!this.paper || !this.paper.canvas || this._panHandlers) {
      return;
    }

    var PAN_DRAG_THRESHOLD = 4;
    var canvas = this.paper.canvas;
    var _this = this;

    // Show grab cursor over the entire graph canvas (including empty space),
    // matching Google Maps-style panning UX.
    canvas.style.cursor = 'grab';
    canvas.style.userSelect = 'none';

    var clearSuppressTimer = function () {
      if (_this._suppressContextMenuTimer !== null) {
        clearTimeout(_this._suppressContextMenuTimer);
        _this._suppressContextMenuTimer = null;
      }
    };

    var restoreDragStyles = function () {
      if (_this.paper && _this.paper.canvas) {
        _this.paper.canvas.style.cursor = 'grab';
      }
      if (document && document.body) {
        document.body.style.cursor = _this._previousBodyCursor;
        document.body.style.userSelect = _this._previousBodyUserSelect;
      }
    };

    var onMouseMove = function (event) {
      if (!_this._panState || !_this._panState.active) {
        return;
      }

      var dx = event.clientX - _this._panState.startX;
      var dy = event.clientY - _this._panState.startY;

      if (!_this._panState.moved) {
        if (Math.abs(dx) <= PAN_DRAG_THRESHOLD && Math.abs(dy) <= PAN_DRAG_THRESHOLD) {
          return;
        }
        _this._panState.moved = true;
        _this._previousBodyCursor = (document && document.body) ?
          (document.body.style.cursor || '') : '';
        _this._previousBodyUserSelect = (document && document.body) ?
          (document.body.style.userSelect || '') : '';
        canvas.style.cursor = 'grabbing';
        if (document && document.body) {
          document.body.style.cursor = 'grabbing';
          document.body.style.userSelect = 'none';
        }
      }

      var targetX = _this._panState.startPanX + dx;
      var targetY = _this._panState.startPanY + dy;
      var requestRAF = (typeof window !== 'undefined' && window.requestAnimationFrame) ?
        window.requestAnimationFrame.bind(window) : null;

      if (!requestRAF) {
        _this.setPanOffset(targetX, targetY, false, _this._cachedDragBounds);
        return;
      }

      // Coalesce rapid mousemove events to one frame per display refresh and
      // reuse cached SVG bounds to avoid synchronous getBBox() reflows.
      var owner = _this.parentVis || _this;
      owner._pendingDragPan = { x: targetX, y: targetY };
      if (owner._dragRafFrame === null) {
        owner._dragRafFrame = requestRAF(function () {
          owner._dragRafFrame = null;
          if (!owner._pendingDragPan) {
            return;
          }
          var pending = owner._pendingDragPan;
          owner._pendingDragPan = null;
          owner.setPanOffset(pending.x, pending.y, false, _this._cachedDragBounds);
        });
      }
    };

    var onMouseUp = function () {
      if (!_this._panState || !_this._panState.active) {
        return;
      }

      var didMove = _this._panState.moved;
      _this._panState.active = false;
      _this._panState.moved = false;

      var owner = _this.parentVis || _this;
      if (owner._pendingDragPan) {
        var pending = owner._pendingDragPan;
        owner._pendingDragPan = null;
        if (owner._dragRafFrame !== null && window.cancelAnimationFrame) {
          window.cancelAnimationFrame(owner._dragRafFrame);
        }
        owner._dragRafFrame = null;
        owner.setPanOffset(pending.x, pending.y, false, _this._cachedDragBounds);
      }
      _this._cachedDragBounds = null;

      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);

      if (didMove) {
        restoreDragStyles();
        clearSuppressTimer();

        _this._suppressContextMenu = true;
        _this._suppressContextMenuTimer = setTimeout(function () {
          _this._suppressContextMenu = false;
          _this._suppressContextMenuTimer = null;
        }, 0);
      }
    };

    var onMouseDown = function (event) {
      // Middle mouse button resets the graph to its default position
      if (event.button === 1) {
        if (typeof event.preventDefault === 'function') {
          event.preventDefault();
        }
        _this.resetPanOffset();
        return;
      }

      // Pan only with the right mouse button
      if (event.button !== 2) {
        return;
      }

      // Prevent native text/SVG selection while dragging across labels
      if (typeof event.preventDefault === 'function') {
        event.preventDefault();
      }

      clearSuppressTimer();
      _this.cancelPanAnimation();
      _this._suppressContextMenu = false;
      var rootVis = _this.parentVis || _this;
      _this._cachedDragBounds = rootVis.getGraphBounds();
      _this._panState = {
        active: true,
        moved: false,
        startX: event.clientX,
        startY: event.clientY,
        startPanX: _this.panOffset.x,
        startPanY: _this.panOffset.y
      };

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    };

    var onContextMenu = function (event) {
      // Suppress the browser context menu during/after right-click panning.
      // On Linux/macOS, contextmenu fires on mousedown before mousemove, so
      // suppress while right-button pan tracking is active too.
      if (
        _this._suppressContextMenu ||
        (_this._panState && _this._panState.active)
      ) {
        event.preventDefault();
        _this._suppressContextMenu = false;
        clearSuppressTimer();
      }
    };

    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('contextmenu', onContextMenu);

    this._panHandlers = {
      canvas: canvas,
      onMouseDown: onMouseDown,
      onContextMenu: onContextMenu,
      onMouseMove: onMouseMove,
      onMouseUp: onMouseUp,
      clearSuppressTimer: clearSuppressTimer,
      restoreDragStyles: restoreDragStyles
    };
  }

  teardownPanHandlers() {
    if (!this._panHandlers) {
      return;
    }

    var h = this._panHandlers;
    h.canvas.removeEventListener('mousedown', h.onMouseDown);
    h.canvas.removeEventListener('contextmenu', h.onContextMenu);
    window.removeEventListener('mousemove', h.onMouseMove);
    window.removeEventListener('mouseup', h.onMouseUp);
    h.clearSuppressTimer();
    this.cancelPanAnimation();

    if (this._panState && this._panState.moved) {
      h.restoreDragStyles();
    }
    if (this.paper && this.paper.canvas) {
      this.paper.canvas.style.cursor = '';
      this.paper.canvas.style.userSelect = '';
    }

    this._panState = null;
    this._cachedDragBounds = null;
    this._suppressContextMenu = false;
    this._panHandlers = null;
  }

  tearDown(options) {
    options = options || {};

    this.teardownPanHandlers();
    this.gitEngine.tearDown();
    this.gitVisuals.tearDown();
    delete this.paper;
    this.originToo('tearDown', arguments);
  }

  die() {
    this.fadeTreeOut();
    setTimeout(function () {
      if (!this.shown) {
        this.tearDown({ fromDie: true });
      }
    }.bind(this), this.getAnimationTime());
    this.originToo('die', arguments);
  }

  myResize() {
    if (!this.paper) { return; }

    var el = this.el;

    var elSize = el.getBoundingClientRect();
    var width = elSize.width;
    var height = elSize.height;

    // if we don't have a container, we need to set our
    // position absolutely to whatever we are tracking
    if (!this.containerElement) {
      var left = this.$el.offset().left;
      var top = this.$el.offset().top;

      $(this.paper.canvas).css({
        position: 'absolute',
        left: left + 'px',
        top: top + 'px'
      });
    } else {
      // set position to absolute so we all stack nicely
      $(this.paper.canvas).css({
        position: 'absolute'
      });
    }

    this.paper.setSize(width, height);
    if (!this.parentVis) {
      this.panOffset = this.clampPanOffset(this.panOffset.x, this.panOffset.y);
      this.originToo('setPanOffset', [this.panOffset.x, this.panOffset.y, true]);
    }
    this.applyViewBox();
    this.gitVisuals.canvasResize(width, height);
    this.originToo('myResize', arguments);
  }
}

exports.Visualization = Visualization;
