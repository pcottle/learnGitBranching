// Pulled out of level/builder.js so it can be unit tested without the React
// views that file imports (same reason as undoBookkeeping.js)
var intl = require('../intl');

// The steps from the "help builder" dialog as lines for the command history,
// so they are still there once the dialog is closed
function getBuilderHelpLines() {
  var dialog = intl.getDialog(require('../dialogs/levelBuilder'));
  return dialog[0].options.markdowns
    .filter(function(line) {
      return line.trim().length;
    })
    .map(function(line) {
      return line
        .replace(/^#+ */, '')
        .replace(/^ *\* */, '- ')
        .replace(/```(.+?)```/g, '<code>$1</code>');
    });
}

exports.getBuilderHelpLines = getBuilderHelpLines;
