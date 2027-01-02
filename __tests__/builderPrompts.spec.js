var { parseBuilderFlags, shouldAskForHint, shouldAskForStartDialog, shouldShowStartDialog } =
  require('../src/js/level/builderPrompts');
var SandboxCommands = require('../src/js/sandbox/commands');

describe('Level builder options', function() {
  it('parses --skipIntro and --noPrompts flags in any order', function() {
    expect(parseBuilderFlags('')).toEqual({ skipIntro: false, noPrompts: false });
    expect(parseBuilderFlags(' --skipIntro')).toEqual({ skipIntro: true, noPrompts: false });
    expect(parseBuilderFlags(' --noPrompts')).toEqual({ skipIntro: true, noPrompts: true });
    expect(parseBuilderFlags(' -noPrompts')).toEqual({ skipIntro: true, noPrompts: true });
    expect(parseBuilderFlags(' --skipIntro --noPrompts')).toEqual({ skipIntro: true, noPrompts: true });
    expect(parseBuilderFlags(' --noPrompts --skipIntro')).toEqual({ skipIntro: true, noPrompts: true });
  });

  it('accepts flags when building a new level or editing an existing one', function() {
    var parsed = SandboxCommands.parse('build level intro1 --noPrompts');
    expect(parsed).toBeTruthy();
    expect(parsed.toSet.method).toBe('build level');
    expect(parsed.toSet.regexResults[1]).toBe('intro1');
    expect(parseBuilderFlags(parsed.toSet.regexResults[2])).toEqual({
      skipIntro: true,
      noPrompts: true
    });

    parsed = SandboxCommands.parse('build level --skipIntro');
    expect(parsed).toBeTruthy();
    expect(parsed.toSet.regexResults[1]).toBe('');
    expect(parseBuilderFlags(parsed.toSet.regexResults[2])).toEqual({
      skipIntro: true,
      noPrompts: false
    });

    expect(SandboxCommands.parse('build level --unknown')).toBe(false);
  });

  it('skips optional hint and start dialog prompts with --noPrompts', function() {
    expect(shouldAskForHint({ noPrompts: false }, {})).toBe(true);
    expect(shouldAskForHint({ noPrompts: false }, { hint: { en_US: 'x' } })).toBe(false);
    expect(shouldAskForHint({ noPrompts: true }, {})).toBe(false);

    expect(shouldAskForStartDialog({ noPrompts: false }, undefined)).toBe(true);
    expect(shouldAskForStartDialog({ noPrompts: false }, {})).toBe(false);
    expect(shouldAskForStartDialog({ noPrompts: true }, undefined)).toBe(false);
  });

  it('does not open a stored start dialog with --noPrompts', function() {
    var startDialog = { en_US: { childViews: [] } };
    expect(shouldShowStartDialog({ noPrompts: false }, startDialog)).toBe(true);
    expect(shouldShowStartDialog({}, startDialog)).toBe(true);
    expect(shouldShowStartDialog({ noPrompts: true }, startDialog)).toBe(false);
    expect(shouldShowStartDialog({ noPrompts: true }, undefined)).toBe(false);
  });
});
