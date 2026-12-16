var LocaleActions = require('../src/js/actions/LocaleActions');
var intl = require('../src/js/intl');
var strings = require('../src/js/intl/strings').strings;
var sequences = require('../src/levels/index').levelSequences;

var customCheckFlags = [
  'compareOnlyMain',
  'compareOnlyMainHashAgnostic',
  'compareOnlyMainHashAgnosticWithAsserts',
  'compareOnlyBranches',
  'compareAllBranchesHashAgnostic',
  'compareAllBranchesAndEnforceBranchCleanup',
  'onlyEvaluateAsserts'
];

describe('goal check reasons', function() {
  afterEach(function() {
    LocaleActions.changeLocale('en_US');
  });

  it('is undefined for a level without a reason', function() {
    expect(intl.getGoalCheckReason({})).toBeUndefined();
  });

  it('prefers the active locale and falls back to English', function() {
    var level = { goalCheckReason: { en_US: 'english', fr_FR: 'francais' } };
    expect(intl.getGoalCheckReason(level)).toEqual('english');

    LocaleActions.changeLocale('fr_FR');
    expect(intl.getGoalCheckReason(level)).toEqual('francais');

    LocaleActions.changeLocale('de_DE');
    expect(intl.getGoalCheckReason(level)).toEqual('english');
  });

  it('has a wrapper string that takes the reason', function() {
    expect(strings['goal-check-reason'].en_US).toContain('{reason}');
    expect(intl.str('goal-check-reason', { reason: 'because' })).toContain('because');
  });

  Object.keys(sequences).forEach(function(sequenceKey) {
    Object.keys(sequences[sequenceKey]).forEach(function(index) {
      var level = sequences[sequenceKey][index];
      var hasCustomCheck = customCheckFlags.some(function(flag) {
        return !!level[flag];
      });
      if (!hasCustomCheck) {
        return;
      }

      it('explains the custom check in ' + level.name.en_US, function() {
        expect(level.goalCheckReason).toBeDefined();
        expect(level.goalCheckReason.en_US).toBeTruthy();
        Object.keys(level.hint).forEach(function(locale) {
          expect(level.goalCheckReason[locale]).toBeTruthy();
        });
        Object.keys(level.goalCheckReason).forEach(function(locale) {
          expect(level.goalCheckReason[locale]).not.toMatch(/[{}<>]/);
        });
      });
    });
  });
});
