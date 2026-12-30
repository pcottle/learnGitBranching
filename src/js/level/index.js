var createDeferred = require('../util/promise').createDeferred;
var React = require('react');
var ReactDOM = require('react-dom');
var _ = require('underscore');

var util = require('../util');
var Main = require('../app');
var intl = require('../intl');
var log = require('../log');

var Errors = require('../util/errors');
var Sandbox = require('../sandbox/').Sandbox;
var GlobalStateActions = require('../actions/GlobalStateActions');
var GlobalStateStore = require('../stores/GlobalStateStore');
var LevelActions = require('../actions/LevelActions');
var LevelStore = require('../stores/LevelStore');
var Visualization = require('../visuals/visualization').Visualization;
var DisabledMap = require('../level/disabledMap').DisabledMap;
var GitShim = require('../git/gitShim').GitShim;
var Commands = require('../commands');

var MultiView = require('../views/multiView').MultiView;
var CanvasTerminalHolder = require('../views').CanvasTerminalHolder;
var getGoalWindowSize = require('../util/goalWindowSize').getGoalWindowSize;
var ConfirmCancelTerminal = require('../views').ConfirmCancelTerminal;
var NextLevelConfirm = require('../views').NextLevelConfirm;
var CertificateView = require('../views/certificateView').CertificateView;
var LevelToolbarView = require('../react_views/LevelToolbarView.jsx');

var TreeCompare = require('../graph/treeCompare');

// regex map lives in its own JSX-free module so it can be required by the parse
// waterfall / tests without loading the level's React views
var regexMap = require('./levelRegexMap').regexMap;
var undoBookkeeping = require('./undoBookkeeping');

var parse = util.genParseCommand(regexMap, 'processLevelCommand');

class Level extends Sandbox {
  initialize(options) {
    options = options || {};
    options.level = options.level || {};

    this.level = options.level;

    this.gitCommandsIssued = [];
    this.solved = false;
    this.wasResetAfterSolved = false;

    this.initGoalData(options);
    this.initName(options);
    this.isGoalExpanded = false;

    // Call super.initialize() first - this creates mainVis
    super.initialize(options);

    // Bind events AFTER mainVis is created (via super.initialize)
    // IMPORTANT: Pass 'this' as context - EventEmitter defaults to itself otherwise
    this.on('minimizeCanvas', this.minimizeGoal, this);
    this.on('resizeCanvas', this.resizeGoal, this);

    this.startOffCommand();

    this.handleOpen(options.deferred);
    LevelActions.setIsSolvingLevel(true);
  }

  getIsGoalExpanded() {
    return this.isGoalExpanded;
  }

  handleOpen(deferred) {
    LevelActions.setIsSolvingLevel(true);
    deferred = deferred || createDeferred();

    // if there is a multiview in the beginning, open that
    // and let it resolve our deferred
    if (GlobalStateStore.getShouldDisableLevelInstructions()) {
      setTimeout(function() {
        deferred.resolve();
      }, 100);
      return;
    }

    if (this.level.startDialog && !this.testOption('noIntroDialog')) {
      new MultiView(Object.assign(
        {},
        intl.getStartDialog(this.level),
        { deferred: deferred }
      ));
      return;
    }

    // otherwise, resolve after a 700 second delay to allow
    // for us to animate easily
    setTimeout(function() {
      deferred.resolve();
    }, this.getAnimationTime() * 1.2);
  }

  objectiveDialog(command, deferred, levelObj) {
    levelObj = (levelObj === undefined) ? this.level : levelObj;

    if (!levelObj || !levelObj.startDialog) {
      command.set('error', new Errors.GitError({
        msg: intl.str('no-start-dialog')
      }));
      deferred.resolve();
      return;
    }

    var dialog = $.extend({}, intl.getStartDialog(levelObj));
    // grab the last slide only
    dialog.childViews = dialog.childViews.slice(-1);
    new MultiView(Object.assign(
      dialog,
      { deferred: deferred }
    ));

    // when its closed we are done
    deferred.promise.then(function() {
      command.set('status', 'finished');
    });
  }

  startDialog(command, deferred) {
    if (!this.level.startDialog) {
      command.set('error', new Errors.GitError({
        msg: intl.str('no-start-dialog')
      }));
      deferred.resolve();
      return;
    }

    this.handleOpen(deferred);
    deferred.promise.then(function() {
      command.set('status', 'finished');
    });
  }

  getEnglishName() {
    return this.level.name.en_US;
  }

  initName() {
    var name = intl.getName(this.level);
    this.levelToolbar = React.createElement(
      LevelToolbarView,
      {
        name: name,
        onGoalClick: this.toggleGoal.bind(this),
        onObjectiveClick: this.toggleObjective.bind(this),
        parent: this
      }
    );
    ReactDOM.render(
      this.levelToolbar,
      document.getElementById('levelToolbarMount')
    );
  }

  initGoalData(options) {
    if (!this.level.goalTreeString || !this.level.solutionCommand) {
      throw new Error('need goal tree and solution');
    }
  }

  takeControl() {
    Main.getEventBaton().stealBaton('processLevelCommand', this.processLevelCommand, this);

    super.takeControl();
  }

  releaseControl() {
    Main.getEventBaton().releaseBaton('processLevelCommand', this.processLevelCommand, this);

    super.releaseControl();
  }

  startOffCommand() {
    var method = this.options.command.get('method');
    if (GlobalStateStore.getShouldDisableLevelInstructions()) {
      Main.getEventBaton().trigger(
        'commandSubmitted',
        'hint; show goal'
      );
      return;
    }

    if (!this.testOption('noStartCommand') && method !== 'importLevelNow') {
      Main.getEventBaton().trigger(
        'commandSubmitted',
        'hint; delay 2000; show goal'
      );
    }
  }

  initVisualization(options) {
    this.mainVis = new Visualization({
      el: options.el || this.getDefaultVisEl(),
      treeString: options.level.startTree
    });
  }

  getGoalWindowText(onlyMain) {
    var reason = intl.getGoalCheckReason(this.level);
    if (!reason) {
      return (onlyMain) ? intl.str('goal-only-main') : undefined;
    }
    var why = intl.str('goal-check-reason', { reason: _.escape(reason) });
    return (onlyMain) ?
      [intl.str('goal-only-main'), why].join('<br/><br/>') :
      [why, intl.str('hide-goal')].join('<br/><br/>');
  }

  initGoalVisualization() {
    var onlyMain = TreeCompare.onlyMainCompared(this.level);
    // first we make the goal visualization holder. it starts off at a size
    // that suits the goal tree, and users can resize it from there
    var goalSize = getGoalWindowSize(this.level.goalTreeString, {
      width: $(window).width(),
      height: $(window).height()
    }) || {};
    this.goalCanvasHolder = new CanvasTerminalHolder({
      text: this.getGoalWindowText(onlyMain),
      parent: this,
      width: goalSize.width,
      height: goalSize.height
    });

    // then we make a visualization. the "el" here is the element to
    // track for size information. the container is where the canvas will be placed
    this.goalVis = new Visualization({
      el: this.goalCanvasHolder.getCanvasLocation(),
      containerElement: this.goalCanvasHolder.getCanvasLocation(),
      treeString: this.level.goalTreeString,
      noKeyboardInput: true,
      smallCanvas: true,
      isGoalVis: true,
      levelBlob: this.level,
      noClick: true
    });

    // If the goal visualization gets dragged to the right side of the screen, then squeeze the main
    // repo visualization a bit to make room. This way, you could have the goal window hang out on
    // the right side of the screen and still see the repo visualization.
    // Save reference so we can unbind in die()
    this.goalDragHandler = function(event, ui) {
      // our left is a negative value now that we start goal windows on the
      // right, so we have to take absolute value
      if (Math.abs(ui.position.left) < 0.4 * $(window).width()) {
        if (!$('#goalPlaceholder').is(':visible')) {
          $('#goalPlaceholder').show();
          this.mainVis.myResize();
        }
      } else {
        if ($('#goalPlaceholder').is(':visible')) {
          $('#goalPlaceholder').hide();
          this.mainVis.myResize();
        }
      }
    }.bind(this);
    this.goalVis.customEvents.on('drag', this.goalDragHandler);

    return this.goalCanvasHolder;
  }

  minimizeGoal(position, size) {
    this.isGoalExpanded = false;
    this.trigger('goalToggled');
    // goalVis is always created when CanvasTerminalHolder is created
    // (via initGoalVisualization), so it must exist when this is called
    this.goalVis.hide();
    this.goalWindowPos = position;
    this.goalWindowSize = size;
    if ($('#goalPlaceholder').is(':visible')) {
      $('#goalPlaceholder').hide();
      this.mainVis.myResize();
    }
  }

  resizeGoal() {
    // goalVis always exists when this is called - resizeCanvas event
    // is only triggered from CanvasTerminalHolder which requires goalVis
    this.goalVis.myResize();
  }

  showSolution(command, deferred) {
    var toIssue = this.level.solutionCommand;
    var issueFunc = function() {
      this.isShowingSolution = true;
      this.wasResetAfterSolved = true;
      Main.getEventBaton().trigger(
        'commandSubmitted',
        toIssue
      );
      log.showLevelSolution(this.getEnglishName());
    }.bind(this);

    var commandStr = command.get('rawStr');
    if (!this.testOptionOnString(commandStr, 'noReset')) {
      toIssue = 'reset --forSolution; ' + toIssue;
    }
    if (this.testOptionOnString(commandStr, 'force')) {
      issueFunc();
      command.finishWith(deferred);
      return;
    }

    // if the level doesn't have an ID, its a GIST import and
    // we don't need to worry about the solved map regardless
    if(this.level.id && !LevelStore.isLevelSolved(this.level.id)){
      // allow them for force the solution
      var confirmDefer = createDeferred();
      var dialog = intl.getDialog(require('../dialogs/confirmShowSolution'))[0];
      var confirmView = new ConfirmCancelTerminal({
        markdowns: dialog.options.markdowns,
        deferred: confirmDefer
      });

      confirmDefer.promise
      .then(issueFunc)
      .catch(function() {
        command.setResult("");
      })
      .then(function() {
      // either way we animate, so both options can share this logic
      setTimeout(function() {
          command.finishWith(deferred);
        }, confirmView.getAnimationTime());
      });
    } else {
      issueFunc();
      command.finishWith(deferred);
    }
  }

  toggleObjective() {
    Main.getEventBaton().trigger(
      'commandSubmitted',
      'objective'
    );
  }

  toggleGoal() {
    if (this.goalCanvasHolder && this.goalCanvasHolder.inDom) {
      this.hideGoal();
    } else {
      this.showGoal();
    }
  }

  showGoal(command, defer) {
    this.isGoalExpanded = true;
    this.trigger('goalToggled');
    this.showSideVis(command, defer, this.goalCanvasHolder, this.initGoalVisualization);
    // showSideVis calls initGoalVisualization if needed, which creates goalVis
    // show the squeezer again if goal is on the right side
    if ($(this.goalVis.el).offset().left > 0.5 * $(window).width()) {
      $('#goalPlaceholder').show();
      this.mainVis.myResize();
    }
  }

  showSideVis(command, defer, canvasHolder, initMethod) {
    var safeFinish = function() {
      if (command) { command.finishWith(defer); }
    };
    if (!canvasHolder || !canvasHolder.inDom) {
      canvasHolder = initMethod.apply(this);
    }

    canvasHolder.restore(this.goalWindowPos, this.goalWindowSize);
    setTimeout(safeFinish, canvasHolder.getAnimationTime());
  }

  hideGoal(command, defer) {
    this.isGoalExpanded = false;
    this.trigger('goalToggled');
    this.hideSideVis(command, defer, this.goalCanvasHolder);
  }

  hideSideVis(command, defer, canvasHolder, vis) {
    var safeFinish = function() {
      if (command) { command.finishWith(defer); }
    };

    if (canvasHolder && canvasHolder.inDom) {
      canvasHolder.die();
      setTimeout(safeFinish, canvasHolder.getAnimationTime());
    } else {
      safeFinish();
    }
  }

  initParseWaterfall(options) {
    super.initParseWaterfall(options);

    // add our specific functionality
    this.parseWaterfall.addFirst(
      'parseWaterfall',
      parse
    );

    this.parseWaterfall.addFirst(
      'instantWaterfall',
      this.getInstantCommands()
    );

    // if we want to disable certain commands...
    if (options.level.disabledMap) {
      // disable these other commands
      this.parseWaterfall.addFirst(
        'instantWaterfall',
        new DisabledMap({
          disabledMap: options.level.disabledMap
        }).getInstantCommands()
      );
    }
  }

  initGitShim(options) {
    // ok we definitely want a shim here
    this.gitShim = new GitShim({
      beforeCB: this.beforeCommandCB.bind(this),
      afterCB: this.afterCommandCB.bind(this),
      afterDeferHandler: this.afterCommandDefer.bind(this)
    });
  }

  undo() {
    // only pop a command off gitCommandsIssued if there's really a tree
    // snapshot for the base class's undo to restore -- see #1298
    if (undoBookkeeping.shouldPopIssuedCommand(this.undoStack)) {
      this.gitCommandsIssued.pop();
    }
    super.undo.apply(this, arguments);
  }

  beforeCommandCB(command) {
    // Alright we actually no-op this in the level subclass
    // so we can tell if the command counted or not... kinda :P
    // We have to save the state in this method since the git
    // engine will change by the time afterCommandCB runs
    this._treeBeforeCommand = this.mainVis.gitEngine.exportTreeString();
  }

  afterCommandCB(command) {
    // only count/record a command if it actually changed the tree -- a
    // command that "counts" by name (e.g. an interactive rebase) but was
    // cancelled or was a no-op reorder must not push a real undo entry,
    // or gitCommandsIssued and undoStack drift apart -- see #1298
    undoBookkeeping.recordCommand({
      gitCommandsIssued: this.gitCommandsIssued,
      undoStack: this.undoStack,
      treeBefore: this._treeBeforeCommand,
      treeAfter: this.mainVis.gitEngine.exportTreeString(),
      rawStr: command.get('rawStr'),
      counts: this.doesCommandCountTowardsTotal(command)
    });
  }

  doesCommandCountTowardsTotal(command) {
    if (command.get('error')) {
      // don't count errors towards our count
      return false;
    }

    var matched = false;
    var commandsThatCount = Commands.commands.getCommandsThatCount();
    Object.values(commandsThatCount).forEach(function(map) {
      Object.values(map).forEach(function(regex) {
        matched = matched || regex.test(command.get('rawStr'));
      });
    });
    return matched;
  }

  afterCommandDefer(defer, command) {
    if (this.solved) {
      command.addWarning(intl.str('already-solved'));
      defer.resolve();
      return;
    }

    var current = this.mainVis.gitEngine.printTree();
    var solved = TreeCompare.dispatchFromLevel(this.level, current);

    if (!solved) {
      defer.resolve();
      return;
    }

    // woohoo!!! they solved the level, lets animate and such
    this.levelSolved(defer);
  }

  getNumSolutionCommands() {
    // strip semicolons in bad places
    var toAnalyze = this.level.solutionCommand.replace(/^;|;$/g, '');
    return toAnalyze.split(';').length;
  }

  testOption(option) {
    return this.options.command && new RegExp('--' + option).test(this.options.command.get('rawStr'));
  }

  testOptionOnString(str, option) {
    return str && new RegExp('--' + option).test(str);
  }

  levelSolved(defer) {
    this.solved = true;

    if (!this.isShowingSolution) {
      var numCommands = this.gitCommandsIssued.length;
      var best = this.getNumSolutionCommands();
      var isBest = numCommands <= best;

      LevelActions.setLevelSolved(this.level.id, isBest);
      log.levelSolved(this.getEnglishName());
    }
    this.hideGoal();

    var nextLevel = LevelStore.getNextLevel(this.level.id);
    var numCommands = this.gitCommandsIssued.length;
    var best = this.getNumSolutionCommands();
    var levelName = this.getEnglishName();

    var skipFinishDialog = this.testOption('noFinishDialog') ||
      this.wasResetAfterSolved;
    var skipFinishAnimation = this.wasResetAfterSolved;

    if (!skipFinishAnimation) {
      GlobalStateActions.levelSolved();
    }

    /**
     * Speed up the animation each time we see it.
     */
    var speed = 1.0;
    switch (GlobalStateStore.getNumLevelsSolved()) {
      case 2:
        speed = 1.5;
        break;
      case 3:
        speed = 1.8;
        break;
      case 4:
        speed = 2.1;
        break;
      case 5:
        speed = 2.4;
        break;
    }
    if (GlobalStateStore.getNumLevelsSolved() > 5) {
      speed = 2.5;
    }

    var finishAnimationChain = null;
    if (skipFinishAnimation) {
      finishAnimationChain = Promise.resolve();
      Main.getEventBaton().trigger(
        'commandSubmitted',
        'echo "level solved! type in \'levels\' to access the next level"'
      );
    } else {
      GlobalStateActions.changeIsAnimating(true);
      finishAnimationChain = this.mainVis.gitVisuals.finishAnimation(speed);
      if (this.mainVis.originVis) {
        finishAnimationChain = finishAnimationChain.then(
          this.mainVis.originVis.gitVisuals.finishAnimation(speed)
        );
      }
    }

    // Every single level is now solved -- that unlocks the certificate.
    var allLevelsSolved = LevelStore.areAllLevelsSolved();
    // Only pop the certificate on its own the first time somebody clears the
    // whole game. It remains available from the button in this dialog when a
    // completed level is replayed.
    var showCertificate = allLevelsSolved &&
      !skipFinishDialog &&
      !LevelStore.hasSeenCertificate();

    if (!skipFinishDialog) {
      finishAnimationChain = finishAnimationChain.then(function() {
        // we want to ask if they will move onto the next level
        // while giving them their results...
        //
        // ...unless this solve was the one that completed the whole game, in
        // which case offering "move on to the next level" would be a lie --
        // celebrate and hand over the certificate instead.
        var nextDialog = new NextLevelConfirm({
          nextLevel: showCertificate ? null : nextLevel,
          numCommands: numCommands,
          best: best,
          levelName: levelName,
          showCertificateCta: allLevelsSolved,
          onCertificateRequest: function() {
            showCertificate = true;
          }
        });

        return nextDialog.getPromise();
      });
    }

    finishAnimationChain
    .then(function() {
      if (!skipFinishDialog && nextLevel && !showCertificate) {
        log.choseNextLevel(nextLevel.id);
        Main.getEventBaton().trigger(
          'commandSubmitted',
          'level ' + nextLevel.id
        );
      }
    })
    .catch(function() {
      // nothing to do, we will just close
    })
    .then(function() {
      GlobalStateActions.changeIsAnimating(false);
      if (showCertificate) {
        LevelStore.markCertificateSeen();
        new CertificateView({});
      }
      defer.resolve();
    });
  }

  die() {
    // Unbind events FIRST before destroying objects they reference
    this.off('minimizeCanvas');
    this.off('resizeCanvas');
    // Unbind goalVis drag handler if it exists
    if (this.goalVis && this.goalDragHandler) {
      this.goalVis.customEvents.off('drag', this.goalDragHandler);
    }

    ReactDOM.unmountComponentAtNode(
      document.getElementById('levelToolbarMount')
    );

    this.hideGoal();
    this.mainVis.die();
    this.releaseControl();

    this.clear();

    delete this.commandCollection;
    delete this.mainVis;
    delete this.goalVis;
    delete this.goalCanvasHolder;
    delete this.goalDragHandler;
    LevelActions.setIsSolvingLevel(false);
  }

  getInstantCommands() {
    var getHint = function() {
      var hint = intl.getHint(this.level);
      if (!hint || !hint.length) {
        return intl.str('no-hint');
      }
      return hint;
    }.bind(this);

    return [
      [/^help$|^\?$/, function() {
        throw new Errors.CommandResult({
          msg: intl.str('help-vague-level')
        });
      }],
      [/^hint$/, function() {
        throw new Errors.CommandResult({
          msg: getHint()
        });
      }]
    ];
  }

  reset(command, deferred) {
    this.gitCommandsIssued = [];

    var commandStr = (command) ? command.get('rawStr') : '';
    if (!this.testOptionOnString(commandStr, 'forSolution')) {
      this.isShowingSolution = false;
    }
    if (this.solved) {
      this.wasResetAfterSolved = true;
    }
    this.solved = false;
    super.reset(command, deferred);
  }

  buildLevel(command, deferred) {
    this.exitLevel();
    setTimeout(function() {
      Main.getSandbox().buildLevel(command, deferred);
    }, this.getAnimationTime() * 1.5);
  }

  importLevel(command, deferred) {
    this.exitLevel();
    setTimeout(function() {
      Main.getSandbox().importLevel(command, deferred);
    }, this.getAnimationTime() * 1.5);
  }

  startLevel(command, deferred) {
    this.exitLevel();

    setTimeout(function() {
      Main.getSandbox().startLevel(command, deferred);
    }, this.getAnimationTime() * 1.5);
    // wow! that was simple :D
  }

  exitLevel(command, deferred) {
    this.die();

    if (!command || !deferred) {
      return;
    }

    setTimeout(function() {
      command.finishWith(deferred);
    }, this.getAnimationTime());

    // we need to fade in the sandbox
    Main.getEventBaton().trigger('levelExited');
  }

  processLevelCommand(command, defer) {
    var methodMap = {
      'show goal': this.showGoal,
      'hide goal': this.hideGoal,
      'show solution': this.showSolution,
      'start dialog': this.startDialog,
      'help level': this.startDialog,
      'objective': this.objectiveDialog
    };
    var method = methodMap[command.get('method')];
    if (!method) {
      throw new Error('woah we don\'t support that method yet', method);
    }

    method.apply(this, [command, defer]);
  }
}

exports.Level = Level;
exports.regexMap = regexMap;
