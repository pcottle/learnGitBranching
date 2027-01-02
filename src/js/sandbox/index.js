var createDeferred = require('../util/promise').createDeferred;
var { createEvents } = require('../util/eventEmitter');

var util = require('../util');
var intl = require('../intl');
var appLoading = require('../util/appLoading');
var Main = require('../app');
var Errors = require('../util/errors');

var Visualization = require('../visuals/visualization').Visualization;
var ParseWaterfall = require('../level/parseWaterfall').ParseWaterfall;
var DisabledMap = require('../level/disabledMap').DisabledMap;
var Command = require('../models/commandModel').Command;
var GitShim = require('../git/gitShim').GitShim;
var LevelActions = require('../actions/LevelActions');
var { parseBuilderFlags } = require('../level/builderPrompts');
var LevelStore = require('../stores/LevelStore');

var Views = require('../views');
var ModalTerminal = Views.ModalTerminal;
var ModalAlert = Views.ModalAlert;
var BuilderViews = require('../views/builderViews');
var MultiView = require('../views/multiView').MultiView;

// ---- progress encoding helpers (added by us) ----
var PROGRESS_PREFIX = 'lgb:';

function _encodeBase64(str) {
  if (typeof Buffer !== 'undefined' && typeof Buffer.from === 'function') {
    return Buffer.from(str, 'utf8').toString('base64');
  }
  // browser: UTF-8 safe so non-ASCII level ids survive the round-trip
  return btoa(unescape(encodeURIComponent(str)));
}

function _decodeBase64(str) {
  if (typeof Buffer !== 'undefined' && typeof Buffer.from === 'function') {
    return Buffer.from(str, 'base64').toString('utf8');
  }
  return decodeURIComponent(escape(atob(str)));
}

// compress {id:{solved,best}} -> {id:{s:0|1,b:0|1}}, then base64 with a prefix
function encodeProgress(rawJSON) {
  var map = JSON.parse(rawJSON);
  var compact = {};
  Object.keys(map).forEach(function(levelID) {
    compact[levelID] = {
      s: map[levelID].solved ? 1 : 0,
      b: map[levelID].best ? 1 : 0
    };
  });
  return PROGRESS_PREFIX + _encodeBase64(JSON.stringify(compact));
}

// reverse of encodeProgress; also accepts the old plain JSON format
function decodeProgress(input) {
  var text = String(input).trim();
  if (text.indexOf(PROGRESS_PREFIX) === 0) {
    text = text.slice(PROGRESS_PREFIX.length);
  }
  var json = (text.charAt(0) === '{')
    ? text // legacy plain JSON
    : _decodeBase64(text);
  var parsed = JSON.parse(json);
  var map = {};
  Object.keys(parsed).forEach(function(levelID) {
    var d = parsed[levelID] || {};
    map[levelID] = {
      solved: d.s === 1 || d.solved === true,
      best: d.b === 1 || d.best === true
    };
  });
  return map;
}

// Sandbox class converted from Backbone.View to ES6 class
class Sandbox {
  // tag name here is purely vestigial. I made this a view
  // simply to use inheritance and have a nice event system in place
  constructor(options) {
    options = options || {};
    this.options = options;
    this.tagName = 'div';

    // Set up events
    var events = createEvents();
    this._events = events._events;
    this.on = events.on.bind(events);
    this.off = events.off.bind(events);
    this.trigger = events.trigger.bind(events);
    this.once = events.once.bind(events);
    this.listenTo = events.listenTo.bind(events);
    this.stopListening = events.stopListening.bind(events);

    this.initialize(options);
  }

  initialize(options) {
    this.initVisualization(options);
    this.initCommandCollection(options);
    this.initParseWaterfall(options);
    this.initGitShim(options);
    this.initUndoStack(options);

    if (!options.wait) {
      this.takeControl();
    }
  }

  getDefaultVisEl() {
    return $('#mainVisSpace')[0];
  }

  getAnimationTime() { return 700 * 1.5; }

  initVisualization(options) {
    this.mainVis = new Visualization({
      el: options.el || this.getDefaultVisEl()
    });
  }

  initUndoStack(options) {
    this.undoStack = [];
  }

  initCommandCollection(options) {
    // don't add it to just any collection -- adding to the
    // CommandUI collection will put in history
    this.commandCollection = Main.getCommandUI().commandCollection;
  }

  initParseWaterfall(options) {
    this.parseWaterfall = new ParseWaterfall();
  }

  initGitShim(options) {
    this.gitShim = new GitShim({
      beforeCB: this.beforeCommandCB.bind(this),
      afterCB: this.afterCommandCB.bind(this)
    });
  }

  takeControl() {
    // we will be handling commands that are submitted, mainly to add the sandbox
    // functionality (which is included by default in ParseWaterfall())
    Main.getEventBaton().stealBaton('commandSubmitted', this.commandSubmitted, this);
    // we obviously take care of sandbox commands
    Main.getEventBaton().stealBaton('processSandboxCommand', this.processSandboxCommand, this);

    // a few things to help transition between levels and sandbox
    Main.getEventBaton().stealBaton('levelExited', this.levelExited, this);

    this.insertGitShim();
  }

  releaseControl() {
    // we will be handling commands that are submitted, mainly to add the sandbox
    // functionality (which is included by default in ParseWaterfall())
    Main.getEventBaton().releaseBaton('commandSubmitted', this.commandSubmitted, this);
    // we obviously take care of sandbox commands
    Main.getEventBaton().releaseBaton('processSandboxCommand', this.processSandboxCommand, this);
    // a few things to help transition between levels and sandbox
    Main.getEventBaton().releaseBaton('levelExited', this.levelExited, this);

    this.releaseGitShim();
  }

  releaseGitShim() {
    if (this.gitShim) {
      this.gitShim.removeShim();
    }
  }

  insertGitShim() {
    // and our git shim goes in after the git engine is ready so it doesn't steal the baton
    // too early
    if (this.gitShim) {
      this.mainVis.customEvents.on('gitEngineReady', function() {
          this.gitShim.insertShim();
      },this);
    }
  }

  beforeCommandCB(command) {
    this._treeBeforeCommand = this.mainVis.gitEngine.exportTreeString();
  }

  afterCommandCB(command) {
    this.pushUndo();
  }

  pushUndo() {
    let currentTree = this.mainVis.gitEngine.exportTreeString();
    if(currentTree === this._treeBeforeCommand) {
      return;
    }

    // go ahead and push the three onto the stack
    this.undoStack.push(this._treeBeforeCommand);
  }

  undo(command, deferred) {
    var toRestore = this.undoStack.pop();
    if (!toRestore) {
      command.set('error', new Errors.GitError({
        msg: intl.str('undo-stack-empty')
      }));
      deferred.resolve();
      return;
    }

    this.mainVis.reset(toRestore);
    setTimeout(function() {
      command.finishWith(deferred);
    }, this.mainVis.getAnimationTime());
  }

  commandSubmitted(value) {
    // allow other things to see this command (aka command history on terminal)
    Main.getEvents().trigger('commandSubmittedPassive', value);

    util.splitTextCommand(value, function(command) {
      this.commandCollection.add(new Command({
        rawStr: command,
        parseWaterfall: this.parseWaterfall
      }));
    }, this);
  }

  startLevel(command, deferred) {
    var regexResults = command.get('regexResults') || [];
    var desiredID = regexResults[1] || '';
    var levelJSON = LevelStore.getLevel(desiredID);

    // handle the case where that level is not found...
    if (!levelJSON) {
      command.addWarning(
        intl.str(
          'level-no-id',
          { id: desiredID }
        )
      );
      Main.getEventBaton().trigger('commandSubmitted', 'levels');

      command.set('status', 'error');
      deferred.resolve();
      return;
    }

    // we don't even need a reference to this,
    // everything will be handled via event baton :DDDDDDDDD
    var whenLevelOpen = createDeferred();
    var Level = require('../level').Level;
    var self = this;

    // the full level definition (dialog copy, trees, solution) is code-split;
    // fetch it before constructing the level.
    LevelStore.loadLevel(desiredID).then(function(loadedLevel) {
      // Keep the existing UI in place until the chunk is ready. The level
      // picker owns its loading state; direct terminal commands simply keep
      // showing the sandbox instead of flashing a blank application shell.
      self.hide();
      self.clear();
      self.currentLevel = new Level({
        level: loadedLevel,
        deferred: whenLevelOpen,
        command: command
      });
    }).catch(function(err) {
      console.error('failed to load level ' + desiredID, err);
      command.addWarning(intl.str('level-load-failed', { id: desiredID }));
      command.set('status', 'error');
      whenLevelOpen.resolve();
    });

    whenLevelOpen.promise.then(function() {
      command.finishWith(deferred);
    });
  }

  buildLevel(command, deferred) {
    this.hide();
    this.clear();

    var whenBuilderOpen = createDeferred();
    var LevelBuilder = require('../level/builder').LevelBuilder;

    var regexResults = command.get('regexResults') || [];
    var toEdit = regexResults[1] || false;
    var self = this;

    // when editing an existing level its full definition may still be lazy
    var loadEdited = toEdit ? LevelStore.loadLevel(toEdit) : Promise.resolve(null);
    if (toEdit) {
      appLoading.showAppLoading();
    }
    loadEdited.then(function() {
      appLoading.hideAppLoading();
      var flags = parseBuilderFlags(regexResults[2]);
      self.levelBuilder = new LevelBuilder({
        deferred: whenBuilderOpen,
        editLevel: toEdit,
        skipIntro: flags.skipIntro,
        noPrompts: flags.noPrompts,
      });
    }).catch(function(err) {
      appLoading.hideAppLoading();
      console.error('failed to load level ' + toEdit, err);
      command.addWarning(intl.str('level-load-failed', { id: toEdit }));
      command.set('status', 'error');
      whenBuilderOpen.resolve();
    });
    whenBuilderOpen.promise.then(function() {
      command.finishWith(deferred);
    });
  }

  exitLevel(command, deferred) {
    command.addWarning(
      intl.str('level-cant-exit')
    );
    command.set('status', 'error');
    deferred.resolve();
  }

  showLevels(command, deferred) {
    var whenClosed = createDeferred();
    Main.getLevelDropdown().show(whenClosed, command);
    whenClosed.promise.then(function() {
      command.finishWith(deferred);
    });
  }

  sharePermalink(command, deferred) {
    var treeJSON = JSON.stringify(this.mainVis.gitEngine.exportTree());
    var url =
      'https://learngitbranching.js.org/?NODEMO&command=importTreeNow%20' + escape(treeJSON);
    command.setResult(
      intl.str('sandbox-tree-link') + '\n' + url
    );
    command.finishWith(deferred);
  }

  copyTextToClipboard(text) {
    if (!util.isBrowser()) {
      return Promise.resolve();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function() {
        this.fallbackCopyText(text);
      }.bind(this));
    }
    this.fallbackCopyText(text);
    return Promise.resolve();
  }

  fallbackCopyText(text) {
    var textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    util.focusWithoutScrolling(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
    } finally {
      document.body.removeChild(textArea);
    }
  }

  saveProgress(command, deferred) {
    var progress = encodeProgress(LevelStore.exportLevelProgress());
    this.copyTextToClipboard(progress).then(function() {
      command.setResult(intl.str('progress-export-copied'));
      command.finishWith(deferred);
    }, function(e) {
      command.set('error', new Errors.GitError({
        msg: intl.str('progress-export-copy-failed', { error: String(e) })
      }));
      command.finishWith(deferred);
    });
  }

  loadProgress(command, deferred) {
    var jsonGrabber = new BuilderViews.MarkdownPresenter({
      previewText: intl.str('progress-import-prompt'),
      fillerText: ' '
    });
    jsonGrabber.deferred.promise
    .then(function(inputText) {
      if (!inputText) {
        command.finishWith(deferred);
        return;
      }
      try {
        LevelStore.importLevelProgress(decodeProgress(inputText));
        command.setResult(intl.str('progress-import-success'));
      } catch (e) {
        command.set('error', new Errors.GitError({
          msg: intl.str('progress-import-error', { error: String(e) })
        }));
      }
      command.finishWith(deferred);
    }.bind(this))
    .catch(function() {
      command.finishWith(deferred);
    });
  }

  showCertificate(command, deferred) {
    var CertificateView = require('../views/certificateView').CertificateView;
    var certificateView = new CertificateView({});
    certificateView.getPromise().then(function() {
      command.finishWith(deferred);
    });
  }

  resetSolved(command, deferred) {
    if (command.get('regexResults').input !== 'reset solved --confirm') {
      command.set('error', new Errors.GitError({
        msg: intl.str('reset-solved-confirm'),
      }));
      command.finishWith(deferred);
      return;
    }

    LevelActions.resetLevelsSolved();
    command.addWarning(
      intl.str('solved-map-reset')
    );
    command.finishWith(deferred);
  }

  processSandboxCommand(command, deferred) {
    // I'm tempted to do cancel case conversion, but there are
    // some exceptions to the rule
    var commandMap = {
      'reset solved': this.resetSolved,
      'undo': this.undo,
      'help general': this.helpDialog,
      'help': this.helpDialog,
      'reset': this.reset,
      'delay': this.delay,
      'clear': this.clear,
      'exit level': this.exitLevel,
      'level': this.startLevel,
      'sandbox': this.exitLevel,
      'levels': this.showLevels,
      'mobileAlert': this.mobileAlert,
      'build level': this.buildLevel,
      'export tree': this.exportTree,
      'import tree': this.importTree,
      'importTreeNow': this.importTreeNow,
      'import level': this.importLevel,
      'importLevelNow': this.importLevelNow,
      'share permalink': this.sharePermalink,
      'certificate': this.showCertificate,
      'save': this.saveProgress,
      'load': this.loadProgress,
    };

    var method = commandMap[command.get('method')];
    if (!method) { throw new Error('no method for that wut'); }

    method.apply(this, [command, deferred]);
  }

  hide() {
    this.mainVis.hide();
  }

  levelExited() {
    this.show();
  }

  show() {
    this.mainVis.show();
  }

  importLevelNow(command, deferred) {
    var options = command.get('regexResults') || [];
    if (options.length < 2) {
      command.set('error', new Errors.GitError({
        msg: intl.str('git-error-options')
      }));
      command.finishWith(deferred);
      return;
    }
    var string = options.input.replace(/importLevelNow\s+/g, '');
    var Level = require('../level').Level;
    try {
      var levelJSON = JSON.parse(unescape(string));
      var whenLevelOpen = createDeferred();
      this.currentLevel = new Level({
        level: levelJSON,
        deferred: whenLevelOpen,
        command: command
      });
      this.hide();

      whenLevelOpen.promise.then(function() {
        command.finishWith(deferred);
      });
    } catch(e) {
      command.set('error', new Errors.GitError({
        msg: intl.str('sandbox-error-something-went-wrong', { error: String(e) })
      }));
      throw e;
    }
    command.finishWith(deferred);
  }

  importTreeNow(command, deferred) {
    var options = command.get('regexResults') || [];
    if (options.length < 2) {
      command.set('error', new Errors.GitError({
        msg: intl.str('git-error-options')
      }));
      command.finishWith(deferred);
    }
    var string = options.input.replace(/importTreeNow\s+/g, '');
    try {
      this.mainVis.gitEngine.loadTreeFromString(string);
    } catch (e) {
      command.set('error', new Errors.GitError({
        msg: String(e)
      }));
    }
    command.finishWith(deferred);
  }

  importTree(command, deferred) {
    var jsonGrabber = new BuilderViews.MarkdownPresenter({
      previewText: intl.str('paste-json'),
      fillerText: ' '
    });
    jsonGrabber.deferred.promise
    .then(function(treeJSON) {
      try {
        this.mainVis.gitEngine.loadTree(JSON.parse(treeJSON));
      } catch(e) {
        this.mainVis.reset();
        new MultiView({
          childViews: [{
            type: 'ModalAlert',
            options: {
              markdowns: [
                '## Error!',
                '',
                'Something is wrong with that JSON! Here is the error:',
                '',
                String(e)
              ]
            }
          }]
        });
      }
    }.bind(this))
    .catch(function() { })
    .then(function() {
      command.finishWith(deferred);
    });
  }

  importLevel(command, deferred) {
    var jsonGrabber = new BuilderViews.MarkdownPresenter({
      previewText: intl.str('paste-json'),
      fillerText: ' '
    });

    jsonGrabber.deferred.promise
    .then(function(inputText) {
      var Level = require('../level').Level;
      try {
        var levelJSON = JSON.parse(inputText);
        var whenLevelOpen = createDeferred();
        this.currentLevel = new Level({
          level: levelJSON,
          deferred: whenLevelOpen,
          command: command
        });
        this.hide();

        whenLevelOpen.promise.then(function() {
          command.finishWith(deferred);
        });
      } catch(e) {
        new MultiView({
          childViews: [{
            type: 'ModalAlert',
            options: {
              markdowns: [
                '## Error!',
                '',
                'Something is wrong with that level JSON, this happened:',
                '',
                String(e)
              ]
            }
          }]
        });
        command.finishWith(deferred);
      }
    }.bind(this))
    .catch(function() {
      command.finishWith(deferred);
    })
    .then();
  }

  exportTree(command, deferred) {
    var treeJSON = JSON.stringify(this.mainVis.gitEngine.exportTree(), null, 2);

    var showJSON = new MultiView({
      childViews: [{
        type: 'MarkdownPresenter',
        options: {
          previewText: intl.str('share-tree'),
          fillerText: treeJSON,
          noConfirmCancel: true
        }
      }]
    });
    showJSON.getPromise()
    .then(function() {
      command.finishWith(deferred);
    });
  }

  clear(command, deferred) {
    Main.getEvents().trigger('clearOldCommands');
    if (command && deferred) {
      command.finishWith(deferred);
    }
  }

  mobileAlert(command, deferred) {
    alert(intl.str('mobile-alert'));
    command.finishWith(deferred);
  }

  delay(command, deferred) {
    var amount = parseInt(command.get('regexResults')[1], 10);
    setTimeout(function() {
      command.finishWith(deferred);
    }, amount);
  }

  reset(command, deferred) {
    this.mainVis.reset();
    this.initUndoStack();

    setTimeout(function() {
      command.finishWith(deferred);
    }, this.mainVis.getAnimationTime());
  }

  helpDialog(command, deferred) {
    var helpDialog = new MultiView({
      childViews: intl.getDialog(require('../dialogs/sandbox'))
    });
    helpDialog.getPromise().then(function() {
      // the view has been closed, lets go ahead and resolve our command
      command.finishWith(deferred);
    }.bind(this));
  }
}

exports.Sandbox = Sandbox;
