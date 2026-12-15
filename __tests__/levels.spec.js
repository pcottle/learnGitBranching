var base = require('./base');
var HeadlessGit = require('../src/js/git/headless').HeadlessGit;
var TreeCompare = require('../src/js/graph/treeCompare');
var grabbingOneCommit = require('../src/levels/mixed/grabbingOneCommit').level;

describe('GitEngine Levels', function() {
  var branchingLevel = require('../src/levels/intro/branching').level;

  it('teaches git switch in the introductory branching lesson', function() {
    expect(branchingLevel.solutionCommand).toContain('git switch');
    expect(branchingLevel.hint.en_US).toContain('git switch');
    expect(JSON.stringify(branchingLevel.startDialog.en_US)).toContain('git switch');
    expect(JSON.stringify(branchingLevel.startDialog.en_US)).not.toContain('experimental');
  });

  it('requires all branches in Grabbing Just 1 Commit to match the goal', function() {
    var headless = new HeadlessGit();
    headless.gitEngine.loadTreeFromString(grabbingOneCommit.startTree);

    return headless.sendCommand('git checkout main; git cherry-pick C4').then(function() {
      expect(TreeCompare.dispatchFromLevel(
        grabbingOneCommit,
        headless.gitEngine.printTree()
      )).toBe(false);
    });
  });

  it('solves Grabbing Just 1 Commit with interactive rebase', function() {
    var headless = new HeadlessGit();
    headless.gitEngine.loadTreeFromString(grabbingOneCommit.startTree);

    return headless.sendCommand(
      'git rebase -i main --interactive-test C4; git rebase bugFix main'
    ).then(function() {
      expect(TreeCompare.dispatchFromLevel(
        grabbingOneCommit,
        headless.gitEngine.printTree()
      )).toBe(true);
    });
  });

  it('accepts cherry-picking C4 when bugFix points to the copied commit', function() {
    var headless = new HeadlessGit();
    headless.gitEngine.loadTreeFromString(grabbingOneCommit.startTree);

    return headless.sendCommand(
      'git checkout main; git cherry-pick C4; git branch -f bugFix main'
    ).then(function() {
      expect(TreeCompare.dispatchFromLevel(
        grabbingOneCommit,
        headless.gitEngine.printTree()
      )).toBe(true);
    });
  });

  var sequences = require('../src/levels/index').levelSequences;
  Object.keys(sequences).forEach(function(sequenceKey) {
    var levels = sequences[sequenceKey];
    Object.keys(levels).forEach(function(index) {
      var levelBlob = levels[index];
      it('solves level ' + levelBlob['name']['en_US'] + ' in sequence ' + sequenceKey, function() {
        base.expectLevelSolved(levelBlob);
      });
    }.bind(this));
  });
});
