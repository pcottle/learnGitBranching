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

function getBuilderHint({ level, definedGoal, gitCommandsIssued, options }) {
  // A new builder has a sample solution. Defining a new start clears the
  // solution, even when editing a level that already had a goal.
  var hasCommands = gitCommandsIssued.length > 0;
  var hasGoal = definedGoal && level.solutionCommand && (hasCommands || options.editLevel);
  var next = level.name ? 'finish' : 'define name';
  if (!hasGoal) {
    next = level.startTree ? 'define goal' : 'define start';
  }

  var lines = getBuilderHelpLines();
  var command = '<code>' + next + '</code>';
  var index = lines.findIndex(line => line.includes(command));
  if (index < 0) {
    return command;
  }
  // The instruction to build each tree comes just before its define command.
  if (!hasGoal && !hasCommands && index > 0) {
    return lines[index - 1] + '\n' + lines[index];
  }
  return lines[index];
}

exports.getBuilderHelpLines = getBuilderHelpLines;
exports.getBuilderHint = getBuilderHint;
