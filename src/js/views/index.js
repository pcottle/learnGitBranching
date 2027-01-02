var _ = require('underscore');
var createDeferred = require('../util/promise').createDeferred;
var { marked } = require('marked');

var Main = require('../app');
var intl = require('../intl');
var Constants = require('../util/constants');
var KeyboardListener = require('../util/keyboard').KeyboardListener;
var debounce = require('../util/debounce');
var throttle = require('../util/throttle');
var { createEvents } = require('../util/eventEmitter');
var sharing = require('../util/sharing');
var modalA11y = require('../util/modalA11y');

// ModalTerminal uses .draggable(); load it here rather than relying on
// rebaseView.js, which is only required lazily when `git rebase -i` runs.
// version.js must come first: it creates `$.ui`, and in browser-globals mode
// the other jquery-ui modules don't pull it in themselves.
require('jquery-ui/ui/version');
require('jquery-ui/ui/widget');
require('jquery-ui/ui/data');
require('jquery-ui/ui/scroll-parent');
require('jquery-ui/ui/plugin');
require('jquery-ui/ui/safe-active-element');
require('jquery-ui/ui/safe-blur');
require('jquery-ui/ui/widgets/mouse');
require('jquery-ui/ui/widgets/draggable');
// the goal window can be resized by dragging its edges
require('jquery-ui/ui/disable-selection');
require('jquery-ui/ui/widgets/resizable');

// Base View class - replacement for Backbone.View
class BaseView {
  constructor(options) {
    options = options || {};
    this.tagName = options.tagName || this.tagName || 'div';
    this.className = options.className || this.className || '';
    this.el = options.el || document.createElement(this.tagName);
    if (this.className && !options.el) {
      this.el.className = this.className;
    }
    this.$el = $(this.el);
    this.options = options;
  }

  $(selector) {
    return this.$el.find(selector);
  }

  getDestination() {
    return this.destination || this.container.getInsideElement();
  }

  tearDown() {
    this.$el.remove();
    if (this.container) {
      this.container.tearDown();
    }
  }

  renderAgain(HTML) {
    HTML = HTML || this.template(this.JSON);
    this.$el.html(HTML);
  }

  render(HTML) {
    this.renderAgain(HTML);
    var destination = this.getDestination();
    $(destination).append(this.el);
  }
}

class ResolveRejectBase extends BaseView {
  resolve() {
    this.deferred.resolve();
  }

  reject() {
    this.deferred.reject();
  }
}

class PositiveNegativeBase extends BaseView {
  positive() {
    this.navEvents.trigger('positive');
  }

  exit() {
    this.navEvents.trigger('exit');
  }

  negative() {
    this.navEvents.trigger('negative');
  }
}

class ContainedBase extends BaseView {
  getAnimationTime() { return 700; }

  show() {
    this.container.show();
  }

  hide() {
    this.container.hide();
  }

  die() {
    this.hide();
    setTimeout(function() {
      this.tearDown();
    }.bind(this), this.getAnimationTime() * 1.1);
  }
}

class GeneralButton extends ContainedBase {
  constructor(options) {
    options = options || {};
    options.tagName = 'a';
    options.className = 'generalButton uiButton';
    super(options);

    this.template = _.template($('#general-button').html());
    this.navEvents = options.navEvents || createEvents();
    this.destination = options.destination;
    if (!this.destination) {
      this.container = new ModalTerminal();
    }

    this.JSON = {
      buttonText: options.buttonText || 'General Button',
      wantsWrapper: (options.wantsWrapper !== undefined) ? options.wantsWrapper : true
    };

    this.render();
    this.$el.on('click', this.click.bind(this));

    if (this.container && !options.wait) {
      this.show();
    }
  }

  click() {
    if (!this.clickFunc) {
      this.clickFunc = throttle(
        this.sendClick.bind(this),
        500
      );
    }
    this.clickFunc();
  }

  sendClick() {
    this.navEvents.trigger('click');
  }
}

class ConfirmCancelView extends ResolveRejectBase {
  constructor(options) {
    options = options || {};
    options.tagName = 'div';
    options.className = 'confirmCancelView box horizontal justify';
    super(options);

    if (!options.destination) {
      throw new Error('needmore');
    }

    this.template = _.template($('#confirm-cancel-template').html());
    this.destination = options.destination;
    this.deferred = options.deferred || createDeferred();
    this.JSON = {
      confirm: options.confirm || intl.str('confirm-button'),
      cancel: options.cancel || intl.str('cancel-button'),
      disableCancelButton: !!options.disableCancelButton,
    };

    this.render();
    this.$('.confirmButton').on('click', this.resolve.bind(this));
    this.$('.cancelButton').on('click', this.reject.bind(this));
  }
}

class LeftRightView extends PositiveNegativeBase {
  constructor(options) {
    options = options || {};
    options.tagName = 'div';
    options.className = 'leftRightView box horizontal center';
    super(options);

    if (!options.destination || !options.events) {
      throw new Error('needmore');
    }

    this.template = _.template($('#left-right-template').html());
    this.destination = options.destination;
    this.pipeEvents = options.events;
    this.navEvents = createEvents();

    this.JSON = {
      showLeft: (options.showLeft === undefined) ? true : options.showLeft,
      lastNav: (options.lastNav === undefined) ? false : options.lastNav
    };

    this.render();
    this.$('div.right').click(this.positive.bind(this));
    this.$('div.left').click(this.negative.bind(this));
    this.$('div.exit').click(this.exit.bind(this));
  }

  exit() {
    this.pipeEvents.trigger('exit');
    PositiveNegativeBase.prototype.exit.call(this);
  }

  positive() {
    this.pipeEvents.trigger('positive');
    PositiveNegativeBase.prototype.positive.call(this);
  }

  negative() {
    this.pipeEvents.trigger('negative');
    PositiveNegativeBase.prototype.negative.call(this);
  }
}

class ModalView {
  constructor(options) {
    options = options || {};
    this.tagName = 'div';
    this.className = 'modalView box horizontal center transitionOpacityLinear';
    this.el = document.createElement(this.tagName);
    this.el.className = this.className;
    // the dialog element itself takes focus when a closing child dialog has
    // no opener left to return to (see restoreFocus)
    this.el.setAttribute('tabindex', '-1');
    this.$el = $(this.el);
    this.template = _.template($('#modal-view-template').html());

    this.shown = false;
    this.opener = null;
    this.render();
    // the modal starts hidden (opacity 0); keep it out of the accessibility
    // tree and the tab order until show() flips it on (issue #960)
    modalA11y.setModalHidden(this.el);
  }

  $(selector) {
    return this.$el.find(selector);
  }

  getAnimationTime() { return 700; }

  render() {
    this.$el.html(this.template({}));
    $('body').append(this.el);
  }

  stealKeyboard() {
    Main.getEventBaton().stealBaton('keydown', this.onKeyDown, this);
    Main.getEventBaton().stealBaton('keyup', this.onKeyUp, this);
    Main.getEventBaton().stealBaton('windowFocus', this.onWindowFocus, this);
    Main.getEventBaton().stealBaton('documentClick', this.onDocumentClick, this);
    $('#commandTextField').blur();
  }

  releaseKeyboard() {
    Main.getEventBaton().releaseBaton('keydown', this.onKeyDown, this);
    Main.getEventBaton().releaseBaton('keyup', this.onKeyUp, this);
    Main.getEventBaton().releaseBaton('windowFocus', this.onWindowFocus, this);
    Main.getEventBaton().releaseBaton('documentClick', this.onDocumentClick, this);
    Main.getEventBaton().trigger('windowFocus');
  }

  onWindowFocus(e) {}
  onDocumentClick(e) {}
  onKeyDown(e) { e.preventDefault(); }
  onKeyUp(e) { e.preventDefault(); }

  show() {
    if (!this.shown) {
      this.opener = modalA11y.getOpener();
    }
    this.toggleZ(true);
    process.nextTick(function() {
      this.toggleShow(true);
    }.bind(this));
  }

  hide() {
    this.toggleShow(false);
    setTimeout(function() {
      if (!this.shown) {
        this.toggleZ(false);
        modalA11y.setModalHidden(this.el);
      }
    }.bind(this), this.getAnimationTime());
  }

  getInsideElement() {
    return this.$('.contentHolder');
  }

  toggleShow(value) {
    if (this.shown === value) { return; }

    if (value) {
      modalA11y.setBackgroundInert(document.body.children, true);
      modalA11y.setModalShown(this.el);
      this.stealKeyboard();
    } else {
      if (!modalA11y.hasOtherShownModal(document.body.children, this.el)) {
        modalA11y.setBackgroundInert(document.body.children, false);
      }
      modalA11y.setModalClosing(this.el);
      this.releaseKeyboard();
      modalA11y.restoreFocus(this.opener, document.body.children, this.el);
      this.opener = null;
    }

    this.shown = value;
    this.$el.toggleClass('show', value);
  }

  toggleZ(value) {
    this.$el.toggleClass('inFront', value);
  }

  tearDown() {
    this.$el.html('');
    $('body')[0].removeChild(this.el);
  }
}

class ModalTerminal extends ContainedBase {
  constructor(options) {
    options = options || {};
    options.tagName = 'div';
    options.className = 'modalTerminal box flex1';
    super(options);

    this.template = _.template($('#terminal-window-template').html());
    this.navEvents = options.events || createEvents();
    this.container = new ModalView();
    this.JSON = {
      title: options.title,
      closeWindowText: intl.str('close-window')
    };

    this.render();
    this.$('div.inside').on('click', this.onClick.bind(this));
    this.$('div.controls div.close').on('click', this.onCloseButtonClick.bind(this));
  }

  updateTitle(title) {
    this.$('.modal-title').text(title);
  }

  onCloseButtonClick() {
    Main.getEventBaton().trigger('onCloseButtonClick');
  }

  onClick() {
    this.navEvents.trigger('click');
  }

  getInsideElement() {
    return this.$('.inside');
  }
}

class ModalAlert extends ContainedBase {
  constructor(options) {
    options = options || {};
    options.tagName = 'div';
    super(options);

    this.template = _.template($('#modal-alert-template').html());
    this.options = options;
    this.JSON = {
      title: options.title || 'Something to say',
      text: options.text || 'Here is a paragraph',
      markdown: options.markdown
    };

    if (options.markdowns) {
      this.JSON.markdown = options.markdowns.join('\n');
    }

    this.container = new ModalTerminal({});
    this.render();

    if (!options.wait) {
      this.show();
    }
  }

  render() {
    var HTML = (this.JSON.markdown) ?
      marked(this.JSON.markdown) :
      this.template(this.JSON);
    if (this.options._dangerouslyInsertHTML) {
      HTML += this.options._dangerouslyInsertHTML;
    }
    ContainedBase.prototype.render.call(this, HTML);
  }

  getDestination() {
    return this.container.getInsideElement();
  }
}

class ConfirmCancelTerminal {
  constructor(options) {
    options = options || {};

    this.deferred = options.deferred || createDeferred();
    this.modalAlert = new ModalAlert(Object.assign(
      {},
      { markdown: '#you sure?' },
      options
    ));

    var buttonDefer = createDeferred();
    this.buttonDefer = buttonDefer;
    this.confirmCancel = new ConfirmCancelView({
      deferred: buttonDefer,
      destination: this.modalAlert.getDestination()
    });

    buttonDefer.promise
    .then(this.deferred.resolve)
    .catch(this.deferred.reject)
    .then(function() {
      this.close();
    }.bind(this));

    this.navEvents = createEvents();
    this.navEvents.on('positive', this.positive, this);
    this.navEvents.on('negative', this.negative, this);
    this.keyboardListener = new KeyboardListener({
      events: this.navEvents,
      aliasMap: {
        enter: 'positive',
        esc: 'negative'
      }
    });

    if (!options.wait) {
      this.modalAlert.show();
    }
  }

  positive() {
    this.buttonDefer.resolve();
  }

  negative() {
    this.buttonDefer.reject();
  }

  getAnimationTime() { return 700; }

  show() {
    this.modalAlert.show();
  }

  hide() {
    this.modalAlert.hide();
  }

  getPromise() {
    return this.deferred.promise;
  }

  close() {
    this.keyboardListener.mute();
    this.modalAlert.die();
  }
}

class NextLevelConfirm extends ConfirmCancelTerminal {
  constructor(options) {
    options = options || {};
    var nextLevelName = (options.nextLevel) ?
      intl.getName(options.nextLevel) :
      '';

    var markdowns = intl.getDialog(require('../dialogs/nextLevel'))[0].options.markdowns;
    var markdown = markdowns.join('\n');
    markdown = intl.template(markdown, {
      numCommands: options.numCommands,
      best: options.best
    });

    if (options.numCommands == options.best) {
      markdown = markdown + '\n\n' + intl.str('finish-dialog-win');
    } else if (options.numCommands < options.best) {
      markdown = markdown + '\n\n' + intl.str('finish-dialog-win-exceeded');
    } else {
      markdown = markdown + '\n\n' + intl.str('finish-dialog-lose', {best: options.best});
    }

    markdown = markdown + '\n\n';
    var extraHTML = '';
    if (options.nextLevel) {
      markdown = markdown + intl.str('finish-dialog-next', {nextLevel: nextLevelName});
    } else {
      extraHTML = '<p class="catchadream">' + intl.str('finish-dialog-finished') +
        ' (ﾉ^_^)ﾉ (ﾉ^_^)ﾉ (ﾉ^_^)ﾉ' +
        '</p>';
    }

    var currentLevelName = options.levelName || '';

    // Finishing the very last remaining level unlocks the certificate, so
    // offer a way straight to it.
    if (options.showCertificateCta) {
      extraHTML += '<div class="certificateCtaSection">' +
        '<button type="button" class="certificateCtaButton"' +
        ' data-certificate-cta>' +
        intl.str('certificate-cta') +
        '</button>' +
        '</div>';
    }

    extraHTML += sharing.buildShareSectionHTML(
      sharing.buildShareText(currentLevelName)
    );

    options = Object.assign(
      {},
      options,
      {
        markdown: markdown,
        _dangerouslyInsertHTML: extraHTML
      }
    );

    super(options);

    // Wire up share button clicks via event delegation on the modal container
    var modalEl = this.modalAlert && this.modalAlert.$el;
    if (modalEl) {
      sharing.bindShareButtons(modalEl);

      if (options.onCertificateRequest) {
        modalEl.on('click', '[data-certificate-cta]', function(e) {
          e.preventDefault();
          options.onCertificateRequest();
          // Dismiss without advancing to a next level; the caller opens the
          // certificate once this dialog has finished animating away.
          this.negative();
        }.bind(this));
      }
    }
  }
}

class ViewportAlert {
  constructor(options) {
    this.grabBatons();
    this.modalAlert = new ModalAlert({
      markdowns: this.markdowns
    });
    this.modalAlert.show();
  }

  grabBatons() {
    Main.getEventBaton().stealBaton(this.eventBatonName, this.batonFired, this);
  }

  releaseBatons() {
    Main.getEventBaton().releaseBaton(this.eventBatonName, this.batonFired, this);
  }

  finish() {
    this.releaseBatons();
    this.modalAlert.die();
  }
}

class WindowSizeAlertWindow extends ViewportAlert {
  constructor(options) {
    // Set properties before super() since super calls grabBatons
    options = options || {};
    super(options);
  }

  // These are accessed by parent constructor via grabBatons
  get eventBatonName() { return 'windowSizeCheck'; }
  get markdowns() {
    return [
      '## That window size is not supported :-/',
      'Please resize your window back to a supported size',
      '',
      '(and of course, pull requests to fix this are appreciated :D)'
    ];
  }

  batonFired(size) {
    if (size.w > Constants.VIEWPORT.minWidth &&
        size.h > Constants.VIEWPORT.minHeight) {
      this.finish();
    }
  }
}

class ZoomAlertWindow extends ViewportAlert {
  constructor(options) {
    if (!options || !options.level) { throw new Error('need level'); }
    super(options);
    this._level = options.level;
  }

  get eventBatonName() { return 'zoomChange'; }
  get markdowns() {
    return [
      '## That zoom level of ' + this._level + ' is not supported :-/',
      'Please zoom back to a supported zoom level with Ctrl + and Ctrl -',
      '',
      '(and of course, pull requests to fix this are appreciated :D)'
    ];
  }

  batonFired(level) {
    if (level <= Constants.VIEWPORT.maxZoom &&
        level >= Constants.VIEWPORT.minZoom) {
      this.finish();
    }
  }
}

class CanvasTerminalHolder extends BaseView {
  constructor(options) {
    options = options || {};
    options.tagName = 'div';
    options.className = 'canvasTerminalHolder box flex1';
    super(options);

    this.template = _.template($('#terminal-window-bare-template').html());
    this.parent = options.parent;
    this.minHeight = options.minHeight || 200;
    this.minWidth = options.minWidth || 250;
    this.destination = $('body');
    this.JSON = {
      title: options.title || intl.str('goal-to-reach'),
      text: options.text || intl.str('hide-goal'),
      closeWindowText: intl.str('close-window')
    };

    this.render();
    this.inDom = true;

    this.$terminal = this.$el.find('.terminal-window-holder').first();
    this.$terminal.height(options.height || 0.8 * $(window).height());
    if (options.width) {
      this.$terminal.width(options.width);
    }
    this.$terminal.draggable({
      cursor: 'move',
      handle: '.toolbar',
      containment: '#interfaceWrapper',
      scroll: false
    });
    this.$terminal.resizable({
      handles: 'n, e, s, w, ne, nw, se, sw',
      minWidth: this.minWidth,
      minHeight: this.minHeight,
      start: this.onResizeStart.bind(this),
      resize: this.onResize.bind(this),
      stop: this.onResizeStop.bind(this)
    });

    $(window).on('resize', debounce(this.recalcLayout.bind(this), 300));
    // Only close via the window's close control; clicks inside should not auto-hide
    this.$('div.controls div.close').on('click', this.onClick.bind(this));

    if (options.additionalClass) {
      this.$el.addClass(options.additionalClass);
    }
  }

  getAnimationTime() { return 700; }

  onResizeStart() {
    // don't let a layout animation that is still running fight the user
    this.$terminal.stop(true);
  }

  onResize(event, ui) {
    // The holder is anchored to the right edge of the screen, so changing its
    // width already moves its left edge. Keep the opposite edge pinned by
    // overriding the left offset jQuery UI computes for us.
    var axis = this.$terminal.resizable('instance').axis || '';
    var left = ui.originalPosition.left;
    if (axis.indexOf('e') !== -1) {
      left += ui.size.width - ui.originalSize.width;
    }
    this.$terminal.css('left', left + 'px');
    ui.position.left = left;

    this.parent.trigger('resizeCanvas');
  }

  onResizeStop() {
    this.recalcLayout();
  }

  onClick() {
    this.die();
  }

  die() {
    this.minimize();
    this.inDom = false;

    setTimeout(function() {
      this.tearDown();
    }.bind(this), this.getAnimationTime());
  }

  minimize() {
    this.parent.trigger('minimizeCanvas', {
      left: this.$terminal.css('left'),
      top: this.$terminal.css('top')
    }, {
      width: this.$terminal.css('width'),
      height: this.$terminal.css('height')
    });

    this.$terminal.animate({
      height: '0px',
      opacity: 0
    }, this.getAnimationTime());
  }

  restore(pos, size) {
    var self = this;
    pos = pos || { top: this.$terminal.css('top'), left: this.$terminal.css('left') };
    size = size || { width: this.$terminal.css('width'), height: this.$terminal.css('height') };

    this.$terminal.css({
      top: pos.top,
      left: pos.left,
      width: size.width,
      height: '0px',
      opacity: '0'
    });

    this.$terminal.animate({
      height: size.height,
      opacity: 1
    }, this.getAnimationTime(), function() {
        self.recalcLayout();
    });
  }

  recalcLayout() {
    var parent = this.parent,
        $window = $(window),
        windowWidth = $window.width(),
        windowHeight = $window.height(),
        width = this.$terminal.outerWidth(),
        height = this.$terminal.outerHeight(),
        offset = this.$terminal.offset(),
        maxHeight = Math.max(0.95 * windowHeight, this.minHeight),
        maxWidth = Math.max(windowWidth, this.minWidth);

    // keep whatever size the user picked, as long as it fits on screen
    width = Math.min(Math.max(width, this.minWidth), maxWidth);
    height = Math.min(Math.max(height, this.minHeight), maxHeight);

    // then nudge the window back into view if it hangs off any edge
    var left = Math.min(offset.left, windowWidth - width);
    left = Math.max(left, 0);
    var top = Math.min(offset.top, windowHeight - height);
    top = Math.max(top, 0);

    var currentLeft = parseFloat(this.$terminal.css('left')) || 0;
    var currentTop = parseFloat(this.$terminal.css('top')) || 0;
    var target = {
      left: (currentLeft + left - offset.left) + 'px',
      top: (currentTop + top - offset.top) + 'px',
      width: width + 'px',
      height: height + 'px'
    };

    var needsAdjusting = Math.abs(left - offset.left) >= 1 ||
      Math.abs(top - offset.top) >= 1 ||
      Math.abs(width - this.$terminal.outerWidth()) >= 1 ||
      Math.abs(height - this.$terminal.outerHeight()) >= 1;
    if (!needsAdjusting) {
      parent.trigger('resizeCanvas');
      return;
    }

    this.$terminal.animate(target, this.getAnimationTime(), function () {
        parent.trigger('resizeCanvas');
    });
  }

  getCanvasLocation() {
    return this.$('div.inside')[0];
  }
}

exports.BaseView = BaseView;
exports.GeneralButton = GeneralButton;
exports.ModalView = ModalView;
exports.ModalTerminal = ModalTerminal;
exports.ModalAlert = ModalAlert;
exports.ContainedBase = ContainedBase;
exports.ConfirmCancelView = ConfirmCancelView;
exports.LeftRightView = LeftRightView;
exports.ZoomAlertWindow = ZoomAlertWindow;
exports.ConfirmCancelTerminal = ConfirmCancelTerminal;
exports.WindowSizeAlertWindow = WindowSizeAlertWindow;

exports.CanvasTerminalHolder = CanvasTerminalHolder;
exports.NextLevelConfirm = NextLevelConfirm;
