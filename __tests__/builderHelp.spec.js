var getBuilderHelpLines = require('../src/js/level/builderHelp').getBuilderHelpLines;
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
