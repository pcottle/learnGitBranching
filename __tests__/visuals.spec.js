
var VisBranch = require('../src/js/visuals/visBranch');
var GitVisuals = require('../src/js/visuals').GitVisuals;
var Visualization = require('../src/js/visuals/visualization').Visualization;

describe('visBranch', function() {
  describe('getBranchColor', function() {
    beforeEach(function() {
      VisBranch.branchColorIndex = 0;
      VisBranch.assignedBranchColors = {};
    });

    it('should return the correct color for main', function() {
      expect(VisBranch.randomHueString('main')).toEqual('#00FF7F');
    });

    it('should return the correct color for master', function() {
      expect(VisBranch.randomHueString('master')).toEqual('#0074D9');
    });

    it('should return a color from the palette for other branch names', function() {
      var color = VisBranch.randomHueString('my-branch');
      expect(VisBranch.BRANCH_COLOR_PALETTE).toContain(color);
    });

    it('should return the same color for the same branch name', function() {
      var color1 = VisBranch.randomHueString('my-branch');
      var color2 = VisBranch.randomHueString('my-branch');
      expect(color1).toEqual(color2);
    });
  });

});

describe('GitVisuals', function() {
  it('removeBranch removes the matching visual branch', function() {
    var targetBranch = { id: 'foo' };
    var otherBranch = { id: 'bar' };
    var removed = false;

    var visBranch = {
      get: function(key) {
        if (key === 'branch') return targetBranch;
      },
      remove: function() {
        removed = true;
      }
    };

    var otherVisBranch = {
      get: function(key) {
        if (key === 'branch') return otherBranch;
      },
      remove: function() {}
    };

    var fake = {
      gitEngine: {},
      gitReady: true,
      visBranchCollection: {
        models: [visBranch, otherVisBranch],
        each: function(callback, context) {
          this.models.forEach(callback, context);
        },
        remove: function(model) {
          var index = this.models.indexOf(model);
          if (index > -1) this.models.splice(index, 1);
        }
      },
      removeVisBranch: function(toRemove) {
        this.visBranchCollection.remove(toRemove);
      }
    };

    GitVisuals.prototype.removeBranch.call(fake, targetBranch);

    expect(removed).toBe(true);
    expect(fake.visBranchCollection.models).not.toContain(visBranch);
    expect(fake.visBranchCollection.models).toContain(otherVisBranch);
  });

  it('removeBranch no-ops when the branch is not found', function() {
    var missingBranch = { id: 'missing' };
    var removed = false;

    var visBranch = {
      get: function(key) {
        if (key === 'branch') return { id: 'present' };
      },
      remove: function() {
        removed = true;
      }
    };

    var fake = {
      gitEngine: {},
      gitReady: true,
      visBranchCollection: {
        models: [visBranch],
        each: function(callback, context) {
          this.models.forEach(callback, context);
        },
        remove: function(model) {
          var index = this.models.indexOf(model);
          if (index > -1) this.models.splice(index, 1);
        }
      },
      removeVisBranch: function(toRemove) {
        this.visBranchCollection.remove(toRemove);
      }
    };

    GitVisuals.prototype.removeBranch.call(fake, missingBranch);

    expect(removed).toBe(false);
    expect(fake.visBranchCollection.models.length).toBe(1);
  });

  it('removeBranch defers work when git is not ready', function() {
    var deferred = [];
    var fake = {
      gitEngine: null,
      gitReady: false,
      visBranchCollection: { models: [], each: function() {} },
      removeVisBranch: function() {},
      defer: function(action) {
        deferred.push(action);
      }
    };

    GitVisuals.prototype.removeBranch.call(fake, { id: 'foo' });

    expect(deferred.length).toBe(1);
    expect(typeof deferred[0]).toBe('function');
  });

  it('removeTag removes the matching visual tag', function() {
    var targetTag = { id: 'v1.0' };
    var otherTag = { id: 'v2.0' };
    var removed = false;

    var visTag = {
      get: function(key) {
        if (key === 'tag') return targetTag;
      },
      remove: function() {
        removed = true;
      }
    };

    var otherVisTag = {
      get: function(key) {
        if (key === 'tag') return otherTag;
      },
      remove: function() {}
    };

    var fake = {
      gitEngine: {},
      gitReady: true,
      visTagCollection: {
        models: [visTag, otherVisTag],
        each: function(callback, context) {
          this.models.forEach(callback, context);
        },
        remove: function(model) {
          var index = this.models.indexOf(model);
          if (index > -1) this.models.splice(index, 1);
        }
      },
      removeVisTag: function(toRemove) {
        this.visTagCollection.remove(toRemove);
      }
    };

    GitVisuals.prototype.removeTag.call(fake, targetTag);

    expect(removed).toBe(true);
    expect(fake.visTagCollection.models).not.toContain(visTag);
    expect(fake.visTagCollection.models).toContain(otherVisTag);
  });

  it('removeTag defers work when git is not ready', function() {
    var deferred = [];
    var fake = {
      gitEngine: null,
      gitReady: false,
      visTagCollection: { models: [], each: function() {} },
      removeVisTag: function() {},
      defer: function(action) {
        deferred.push(action);
      }
    };

    GitVisuals.prototype.removeTag.call(fake, { id: 'v1.0' });

    expect(deferred.length).toBe(1);
    expect(typeof deferred[0]).toBe('function');
  });

  it('addBranchFromEvent defers when git is not ready', function() {
    var deferred = [];
    var fake = {
      gitEngine: null,
      gitReady: false,
      defer: function(action) {
        deferred.push(action);
      },
      addBranch: function() {}
    };

    GitVisuals.prototype.addBranchFromEvent.call(fake, { id: 'branch' });

    expect(deferred.length).toBe(1);
    expect(typeof deferred[0]).toBe('function');
  });

  it('addTagFromEvent calls addTag when git is ready', function() {
    var added = false;
    var fake = {
      gitEngine: {},
      gitReady: true,
      defer: function() {},
      addTag: function() {
        added = true;
      }
    };

    GitVisuals.prototype.addTagFromEvent.call(fake, { id: 'v1.0' });

    expect(added).toBe(true);
  });
});

describe('Visualization camera panning', function() {
  function createMockTarget() {
    var listeners = {};
    return {
      listeners: listeners,
      style: { cursor: '' },
      attrs: {},
      addEventListener: function(type, fn) {
        if (!listeners[type]) listeners[type] = [];
        listeners[type].push(fn);
      },
      removeEventListener: function(type, fn) {
        if (!listeners[type]) return;
        listeners[type] = listeners[type].filter(function(item) {
          return item !== fn;
        });
      },
      dispatch: function(type, event) {
        (listeners[type] || []).slice().forEach(function(fn) {
          fn(event);
        });
      },
      setAttribute: function(name, value) {
        this.attrs[name] = value;
      }
    };
  }

  function createVis(overrides) {
    var canvas = createMockTarget();
    var vis = Object.create(Visualization.prototype);
    vis.paper = {
      canvas: canvas,
      width: 800,
      height: 600
    };
    vis.parentVis = null;
    vis.originVis = null;
    vis.panOffset = { x: 0, y: 0 };
    vis._panState = null;
    vis._panAnimationFrame = null;
    vis._dragRafFrame = null;
    vis._pendingDragPan = null;
    vis._cachedDragBounds = null;
    vis._suppressContextMenu = false;
    vis._suppressContextMenuTimer = null;
    vis._previousBodyCursor = '';
    vis._previousBodyUserSelect = '';
    vis._panHandlers = null;
    if (overrides) {
      Object.assign(vis, overrides);
    }
    return { vis: vis, canvas: canvas };
  }

  var originalWindow;
  var originalDocument;
  var mockWindow;
  var mockDocument;

  beforeEach(function() {
    originalWindow = global.window;
    originalDocument = global.document;
    mockWindow = createMockTarget();
    mockDocument = { body: { style: { cursor: '', userSelect: '' } } };
    global.window = mockWindow;
    global.document = mockDocument;
  });

  afterEach(function() {
    global.window = originalWindow;
    global.document = originalDocument;
  });

  it('ignores left-click mousedown events', function() {
    var ctx = createVis();
    ctx.vis.initPanHandlers();

    ctx.canvas.dispatch('mousedown', { button: 0, clientX: 100, clientY: 100 });
    mockWindow.dispatch('mousemove', { clientX: 200, clientY: 200 });
    mockWindow.dispatch('mouseup', {});

    expect(ctx.vis.panOffset).toEqual({ x: 0, y: 0 });
    expect(ctx.canvas.attrs.viewBox).toBeUndefined();
    expect(ctx.canvas.style.cursor).toBe('grab');
    ctx.vis.teardownPanHandlers();
  });

  it('resets pan offset to default position on middle-click', function() {
    var main = createVis();
    var origin = createVis({ parentVis: main.vis });
    main.vis.originVis = origin.vis;
    origin.vis.initPanHandlers();

    origin.vis.setPanOffset(120, -60);
    expect(main.vis.panOffset).toEqual({ x: 120, y: -60 });
    expect(origin.vis.panOffset).toEqual({ x: 120, y: -60 });

    var prevented = false;
    origin.canvas.dispatch('mousedown', {
      button: 1,
      clientX: 100,
      clientY: 100,
      preventDefault: function() { prevented = true; }
    });

    expect(prevented).toBe(true);
    expect(main.vis.panOffset).toEqual({ x: 0, y: 0 });
    expect(origin.vis.panOffset).toEqual({ x: 0, y: 0 });
    expect(main.canvas.attrs.viewBox).toBe('0 0 800 600');
    expect(origin.canvas.attrs.viewBox).toBe('0 0 800 600');

    origin.vis.teardownPanHandlers();
  });

  it('does not pan when right-click stays within threshold', function() {
    var ctx = createVis();
    ctx.vis.initPanHandlers();

    ctx.canvas.dispatch('mousedown', { button: 2, clientX: 100, clientY: 100 });
    mockWindow.dispatch('mousemove', { clientX: 103, clientY: 104 });
    mockWindow.dispatch('mouseup', {});

    expect(ctx.vis.panOffset).toEqual({ x: 0, y: 0 });
    expect(ctx.canvas.attrs.viewBox).toBeUndefined();
    expect(ctx.canvas.style.cursor).toBe('grab');
    ctx.vis.teardownPanHandlers();
  });

  it('pans viewBox and suppresses contextmenu immediately on right-click drag', function() {
    var ctx = createVis();
    ctx.vis.initPanHandlers();
    expect(ctx.canvas.style.cursor).toBe('grab');

    ctx.canvas.dispatch('mousedown', { button: 2, clientX: 100, clientY: 100 });

    // On Linux/macOS contextmenu may fire on mousedown before mousemove
    var mousedownMenuPrevented = false;
    ctx.canvas.dispatch('contextmenu', {
      preventDefault: function() { mousedownMenuPrevented = true; }
    });
    expect(mousedownMenuPrevented).toBe(true);

    mockWindow.dispatch('mousemove', { clientX: 150, clientY: 80 });
    expect(ctx.vis.panOffset).toEqual({ x: 50, y: -20 });
    expect(ctx.canvas.attrs.viewBox).toBe('-50 20 800 600');
    expect(ctx.canvas.style.cursor).toBe('grabbing');
    expect(mockDocument.body.style.cursor).toBe('grabbing');
    expect(mockDocument.body.style.userSelect).toBe('none');

    mockWindow.dispatch('mouseup', {});
    expect(ctx.canvas.style.cursor).toBe('grab');
    expect(mockDocument.body.style.cursor).toBe('');
    expect(mockDocument.body.style.userSelect).toBe('');

    // On Windows/Chrome contextmenu fires after mouseup
    var mouseupMenuPrevented = false;
    ctx.canvas.dispatch('contextmenu', {
      preventDefault: function() { mouseupMenuPrevented = true; }
    });
    expect(mouseupMenuPrevented).toBe(true);

    ctx.vis.teardownPanHandlers();
  });

  it('syncs pan offset bidirectionally between mainVis and originVis', function() {
    var main = createVis();
    var origin = createVis({ parentVis: main.vis });
    main.vis.originVis = origin.vis;

    // Dragging origin canvas with right mouse button pans both origin and main
    origin.vis.initPanHandlers();
    origin.canvas.dispatch('mousedown', { button: 2, clientX: 50, clientY: 50 });
    mockWindow.dispatch('mousemove', { clientX: 90, clientY: 70 });
    mockWindow.dispatch('mouseup', {});

    expect(main.vis.panOffset).toEqual({ x: 40, y: 20 });
    expect(origin.vis.panOffset).toEqual({ x: 40, y: 20 });
    expect(main.canvas.attrs.viewBox).toBe('-40 -20 800 600');
    expect(origin.canvas.attrs.viewBox).toBe('-40 -20 800 600');

    origin.vis.teardownPanHandlers();
  });

  it('cleans up listeners and restores cursor on teardown mid-drag', function() {
    var ctx = createVis();
    ctx.vis.initPanHandlers();

    ctx.canvas.dispatch('mousedown', { button: 2, clientX: 10, clientY: 10 });
    mockWindow.dispatch('mousemove', { clientX: 30, clientY: 30 });
    expect(ctx.canvas.style.cursor).toBe('grabbing');

    ctx.vis.teardownPanHandlers();

    expect(ctx.canvas.style.cursor).toBe('');
    expect(ctx.canvas.style.userSelect).toBe('');
    expect(mockDocument.body.style.cursor).toBe('');
    expect(mockDocument.body.style.userSelect).toBe('');
    expect((ctx.canvas.listeners.mousedown || []).length).toBe(0);
    expect((ctx.canvas.listeners.contextmenu || []).length).toBe(0);
    expect((mockWindow.listeners.mousemove || []).length).toBe(0);
    expect((mockWindow.listeners.mouseup || []).length).toBe(0);
  });

  it('clamps pan offset so the graph stays inside all four frame edges', function() {
    var ctx = createVis();
    // Graph sits at x:[300, 500], y:[200, 350] inside an 800x600 frame
    ctx.canvas.getBBox = function() {
      return { x: 300, y: 200, width: 200, height: 150 };
    };

    // Drag far left (past left edge): minX with 4px pad is 296 -> minPanX = -296
    ctx.vis.setPanOffset(-999, 0);
    expect(ctx.vis.panOffset.x).toBe(-296);

    // Drag far right (past right edge): maxX with 4px pad is 504 -> maxPanX = 800 - 504 = 296
    ctx.vis.setPanOffset(999, 0);
    expect(ctx.vis.panOffset.x).toBe(296);

    // Drag far up (past top edge): minY with 4px pad is 196 -> minPanY = -196
    ctx.vis.setPanOffset(0, -999);
    expect(ctx.vis.panOffset.y).toBe(-196);

    // Drag far down (past bottom edge): maxY with 4px pad is 354 -> maxPanY = 600 - 354 = 246
    ctx.vis.setPanOffset(0, 999);
    expect(ctx.vis.panOffset.y).toBe(246);
  });

  it('allows panning oversized graphs without pulling edges inside the frame', function() {
    var ctx = createVis();
    // Graph is 1200x900 inside an 800x600 frame (larger than viewport)
    ctx.canvas.getBBox = function() {
      return { x: 0, y: 0, width: 1200, height: 900 };
    };

    // Pulling right must stop when left edge hits frame left (with 4px pad: x = 4)
    ctx.vis.setPanOffset(500, 500);
    expect(ctx.vis.panOffset).toEqual({ x: 4, y: 4 });

    // Pulling left/up must stop when right/bottom edge hits frame right/bottom
    ctx.vis.setPanOffset(-1000, -1000);
    expect(ctx.vis.panOffset).toEqual({ x: -404, y: -304 });
  });

  it('clamps pan offset using the combined bounds of mainVis and originVis', function() {
    var main = createVis();
    var origin = createVis({ parentVis: main.vis });
    main.vis.originVis = origin.vis;

    main.canvas.getBBox = function() {
      return { x: 100, y: 200, width: 200, height: 150 };
    };
    origin.canvas.getBBox = function() {
      return { x: 500, y: 200, width: 200, height: 150 };
    };

    // Combined x range is [100, 700] (+4px pad => [96, 704]) in 800px frame
    main.vis.setPanOffset(-500, 0);
    expect(main.vis.panOffset.x).toBe(-96);
    expect(origin.vis.panOffset.x).toBe(-96);

    main.vis.setPanOffset(500, 0);
    expect(main.vis.panOffset.x).toBe(96);
    expect(origin.vis.panOffset.x).toBe(96);
  });

  it('smoothly animates resetPanOffset with ease-out requestAnimationFrame', function() {
    var ctx = createVis();
    var rafCallbacks = [];
    var nextId = 1;
    mockWindow.requestAnimationFrame = function(cb) {
      var id = nextId++;
      rafCallbacks.push({ id: id, cb: cb });
      return id;
    };
    mockWindow.cancelAnimationFrame = function(id) {
      rafCallbacks = rafCallbacks.filter(function(item) { return item.id !== id; });
    };

    var originalNow = Date.now;
    var nowValue = 1000;
    Date.now = function() { return nowValue; };

    try {
      ctx.vis.setPanOffset(200, -100);
      ctx.vis.resetPanOffset();
      expect(rafCallbacks.length).toBe(1);

      // First rAF frame anchors startTime in the same clock domain
      var startFrame = rafCallbacks.shift();
      startFrame.cb(1000);
      expect(ctx.vis.panOffset).toEqual({ x: 200, y: -100 });

      // Simulate halfway through the 280ms animation (t = 0.5 -> eased = 0.875)
      nowValue = 1140;
      var midFrame = rafCallbacks.shift();
      midFrame.cb(1140);

      expect(ctx.vis.panOffset.x).toBeGreaterThan(0);
      expect(ctx.vis.panOffset.x).toBeLessThan(100);
      expect(ctx.vis.panOffset.y).toBeLessThan(0);
      expect(ctx.vis.panOffset.y).toBeGreaterThan(-50);

      // Finish animation (t >= 1)
      nowValue = 1280;
      var finalFrame = rafCallbacks.shift();
      finalFrame.cb(1280);

      expect(ctx.vis.panOffset).toEqual({ x: 0, y: 0 });
      expect(rafCallbacks.length).toBe(0);
    } finally {
      Date.now = originalNow;
    }
  });

  it('coalesces rapid mousemove drag updates into one animation frame', function() {
    var ctx = createVis();
    var rafCallbacks = [];
    var nextId = 1;
    mockWindow.requestAnimationFrame = function(cb) {
      var id = nextId++;
      rafCallbacks.push({ id: id, cb: cb });
      return id;
    };
    mockWindow.cancelAnimationFrame = function(id) {
      rafCallbacks = rafCallbacks.filter(function(item) { return item.id !== id; });
    };

    ctx.vis.initPanHandlers();
    ctx.canvas.dispatch('mousedown', { button: 2, clientX: 0, clientY: 0 });
    mockWindow.dispatch('mousemove', { clientX: 20, clientY: 10 });
    mockWindow.dispatch('mousemove', { clientX: 60, clientY: 30 });

    // Only one rAF scheduled despite multiple mousemove events
    expect(rafCallbacks.length).toBe(1);
    expect(ctx.vis.panOffset).toEqual({ x: 0, y: 0 });

    var frame = rafCallbacks.shift();
    frame.cb();
    expect(ctx.vis.panOffset).toEqual({ x: 60, y: 30 });

    mockWindow.dispatch('mouseup', {});
    ctx.vis.teardownPanHandlers();
  });
});
