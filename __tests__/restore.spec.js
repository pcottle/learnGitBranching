var HeadlessGit = require('../src/js/git/headless').HeadlessGit;
var restoreLevel = require('../src/levels/workingDir/restore').level;

describe('Restoring all files', function() {
  var repo;

  beforeEach(function() {
    repo = new HeadlessGit();
    repo.gitEngine.loadTreeFromString(restoreLevel.startTree);
  });

  it('unstages every staged file with dot and preserves unstaged changes', async function() {
    await repo.sendCommand('git restore --staged .');
    expect(repo.gitEngine.workingChanges).toEqual({
      'app.js': 'modified',
      'secret.env': 'modified',
      'experiment.js': 'modified'
    });
    expect(repo.gitEngine.getCommitFromRef('HEAD').get('id')).toBe('C1');
  });

  it('discards all unstaged changes with dot and preserves staged changes', async function() {
    await repo.sendCommand('git restore .');
    expect(repo.gitEngine.workingChanges).toEqual({
      'app.js': 'staged',
      'secret.env': 'staged'
    });
  });

  it('handles dot alongside filenames and an already clean working tree', async function() {
    await repo.sendCommand('git restore --staged app.js .; git restore . experiment.js; git restore .');
    expect(repo.gitEngine.workingChanges).toEqual({});
  });

  it('can discard just one file after unstaging everything', async function() {
    await repo.sendCommand('git restore -S .; git restore app.js');
    expect(repo.gitEngine.workingChanges).toEqual({
      'secret.env': 'modified',
      'experiment.js': 'modified'
    });
  });
});
