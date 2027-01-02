// Options and prompt decisions for the level builder. Kept free of view
// imports so it can be unit tested in the headless Jasmine environment.
function parseBuilderFlags(flags) {
  var skipIntro = false;
  var noPrompts = false;
  (flags || '').split(/\s+/).forEach(function(flag) {
    if (flag === '--skipIntro' || flag === '-skipIntro') {
      skipIntro = true;
    }
    if (flag === '--noPrompts' || flag === '-noPrompts') {
      noPrompts = true;
    }
  });
  return {
    skipIntro: skipIntro || noPrompts,
    noPrompts: noPrompts
  };
}

function shouldAskForHint(options, level) {
  return !options.noPrompts && level.hint === undefined;
}

function shouldAskForStartDialog(options, startDialogObj) {
  return !options.noPrompts && startDialogObj === undefined;
}

function shouldShowStartDialog(options, startDialog) {
  return Boolean(startDialog) && !(options && options.noPrompts);
}

module.exports = {
  parseBuilderFlags: parseBuilderFlags,
  shouldAskForHint: shouldAskForHint,
  shouldAskForStartDialog: shouldAskForStartDialog,
  shouldShowStartDialog: shouldShowStartDialog
};
