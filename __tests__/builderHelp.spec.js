var { getBuilderHelpLines, getBuilderHint } = require('../src/js/level/builderHelp');
var dialogs = require('../src/js/dialogs/levelBuilder').dialog;
var LocaleActions = require('../src/js/actions/LocaleActions');

describe('Level builder help lines', function() {
  afterEach(function() {
    LocaleActions.changeLocale('en_US');
  });

  Object.keys(dialogs).forEach(function(locale) {
    it('lists the builder commands without markdown in ' + locale, function() {
      LocaleActions.changeLocale(locale);
      var text = getBuilderHelpLines().join('\n');
      ['define start', 'define goal', 'define hint', 'define name', 'edit dialog', 'finish'].forEach(function(command) {
        expect(text).toContain('<code>' + command + '</code>');
      });
      expect(text).not.toMatch(/```|^#|^ *\*/m);
    });
  });
});

describe('Level builder hint', function() {
  var builder;

  beforeEach(function() {
    builder = {
      level: { solutionCommand: 'placeholder' },
      options: {},
      definedGoal: false,
      gitCommandsIssued: []
    };
  });

  it('follows the current work without treating the placeholder goal as a solution', function() {
    expect(getBuilderHint(builder)).toContain('<code>define start</code>');
    builder.level.startTree = 'start';
    builder.level.solutionCommand = undefined;
    expect(getBuilderHint(builder)).toContain('Enter the series of git commands');
    builder.gitCommandsIssued.push('git commit');
    expect(getBuilderHint(builder)).toContain('<code>define goal</code>');
    expect(getBuilderHint(builder)).not.toContain('Enter the series of git commands');
    builder.definedGoal = true;
    builder.level.solutionCommand = 'git commit';
    expect(getBuilderHint(builder)).toContain('<code>define name</code>');
    builder.level.name = { en_US: 'Test' };
    expect(getBuilderHint(builder)).toContain('<code>finish</code>');

    builder.gitCommandsIssued.pop();
    expect(getBuilderHint(builder)).toContain('Enter the series of git commands');
  });

  it('uses the existing solution when editing, until the start is redefined', function() {
    builder.options.editLevel = 'intro1';
    builder.definedGoal = true;
    builder.level.name = { en_US: 'Test' };
    expect(getBuilderHint(builder)).toContain('<code>finish</code>');
    builder.level.startTree = 'new start';
    builder.level.solutionCommand = undefined;
    expect(getBuilderHint(builder)).toContain('Enter the series of git commands');
  });
});
