var HeadlessGit = require('../src/js/git/headless').HeadlessGit;
var stagingLevel = require('../src/levels/workingDir/staging').level;
var restoreLevel = require('../src/levels/workingDir/restore').level;
var intl = require('../src/js/intl');

async function run(level, command) {
  var repo = new HeadlessGit();
  repo.gitEngine.loadTreeFromString(level.startTree);
  var before = repo.gitEngine.printTree();
  var commands = await new Promise(function(resolve) {
    repo.sendCommand(command, { resolve: resolve });
  });
  return { engine: repo.gitEngine, before: before, error: commands[0].get('error') };
}

describe('git add and git restore without a path', function() {
  [
    { command: 'git add', method: 'add', level: stagingLevel },
    { command: 'git restore', method: 'restore', level: restoreLevel },
    { command: 'git restore --staged', method: 'restore', level: restoreLevel }
  ].forEach(function(test) {
    it(test.command + ' shows an error and leaves every file alone', async function() {
      var result = await run(test.level, test.command);
      expect(result.error && result.error.get('msg'))
        .toBe(intl.str('git-error-args-few', { lower: '1', what: 'with git ' + test.method }));
      expect(result.engine.printTree()).toBe(result.before);
    });
  });

  ['git add .', 'git add -A', 'git add -u'].forEach(function(command) {
    it(command + ' still stages everything', async function() {
      var result = await run(stagingLevel, command);
      expect(result.error).toBeFalsy();
      expect(result.engine.getUnstagedChanges()).toEqual([]);
      expect(result.engine.getStagedChanges().sort()).toEqual(['app.js', 'styles.css']);
    });
  });
});
