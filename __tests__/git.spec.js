var intl = require('../src/js/intl')
var base = require('./base');
var expectTreeAsync = base.expectTreeAsync;
var runCommand = base.runCommand;

describe('Git', function() {
  it('Commits', function() {
    return expectTreeAsync(
      'git commit',
      base.ONE_COMMIT_TREE
    );
  });

  it('handles commit options', function() {
    return expectTreeAsync(
      'git commit; git commit --amend;',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C2%27%22%2C%22id%22%3A%22main%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C2%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('throws with bad arg options', function() {
    return expectTreeAsync(
      'git commit foo; git commit -am -m; git commit -am -a; git commit -am "hi" "ho"; git commit',
      base.ONE_COMMIT_TREE
    );
  });

  it('handles lower case branch options', function() {
    return expectTreeAsync(
      'git branch banana c0; git commit; git checkout -b side banana; git branch -d banana;git branch -f another c1; git commit',
      '{"branches":{"main":{"target":"C2","id":"main"},"side":{"target":"C3","id":"side"},"another":{"target":"C1","id":"another"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C0"],"id":"C3"}},"HEAD":{"target":"side","id":"HEAD"}}'
    );
  });

  it('handles branch options', function() {
    return expectTreeAsync(
      'git branch banana C0; git commit; git checkout -b side banana; git branch -d banana;git branch -f another C1; git commit',
      '{"branches":{"main":{"target":"C2","id":"main"},"side":{"target":"C3","id":"side"},"another":{"target":"C1","id":"another"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C0"],"id":"C3"}},"HEAD":{"target":"side","id":"HEAD"}}'
    );
  });

  describe('git branch --contains', function() {
    var setup = 'git fakeCreateRemote; git branch behind C0; ';

    [
      ['--contains HEAD', '* main\n'],
      ['--contains', '* main\n'],
      ['-r --contains', 'o/main\n'],
      ['-r --contains C1', 'o/main\n'],
      ['--all --contains C1', '* main\no/main\n']
    ].forEach(function(test) {
      it('lists matching branches for ' + test[0], function() {
        return runCommand(setup + 'git branch ' + test[0], function(message) {
          expect(message).toBe(test[1]);
        });
      });
    });

    it('continues after a commit that only a tag points to', async function() {
      var HeadlessGit = require('../src/js/git/headless').HeadlessGit;
      var repo = new HeadlessGit();
      await repo.sendCommand(
        'git checkout C0; git commit; git tag saved; git checkout main; ' +
        'git branch --contains saved; git branch next'
      );
      expect(repo.gitEngine.exportTree().branches.next.target).toBe('C1');
    });
  });

  it('handles branch -m rename of another branch', function() {
    return expectTreeAsync(
      'git branch banana C0; git branch -m banana apple',
      '{"branches":{"main":{"target":"C1","id":"main"},"apple":{"target":"C0","id":"apple"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('handles branch -m rename of current branch', function() {
    return expectTreeAsync(
      'git checkout -b feature; git commit; git branch -m newname',
      '{"branches":{"main":{"target":"C1","id":"main"},"newname":{"target":"C2","id":"newname"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"}},"HEAD":{"target":"newname","id":"HEAD"}}'
    );
  });

  it('handles branch -M force rename overwriting existing branch', function() {
    return expectTreeAsync(
      'git branch foo C0; git branch bar C1; git branch -M foo bar',
      '{"branches":{"main":{"target":"C1","id":"main"},"bar":{"target":"C0","id":"bar"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('does add', function() {
    return expectTreeAsync(
      'git add; git commit',
      base.ONE_COMMIT_TREE
    );
  });

  it('resets with all options', function() {
    return expectTreeAsync(
      'git commit;git reset --soft HEAD~1;git reset --hard HEAD~1;gc;go C1;git reset --hard C3;',
      '{"branches":{"main":{"target":"C3","id":"main"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C1"],"id":"C3"}},"HEAD":{"target":"C1","id":"HEAD"}}'
    );
  });

  it('Checkouts', function() {
    return expectTreeAsync(
      'git checkout -b side',
      '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"side","id":"HEAD"}}'
    );
  });

  describe('Relative refs', function() {
    var HeadlessGit = require('../src/js/git/headless').HeadlessGit;

    [
      ['git branch feat/api; git commit', 'feat/api~1'],
      ['git commit; git branch fix-1_a', 'fix-1_a~1^'],
      ['git tag v1.0', 'v1.0^'],
      ['git fakeCreateRemote', 'o/main~1'],
      ['git commit --amend', "C1'^"],
      ['git commit', 'c2~2'],
      ['git commit --amend', "c1'^"],
      [Array(4).fill('git commit --amend').join('; '), "C1'^4~1"]
    ].forEach(function([setup, ref]) {
      it('checks out the ancestor named by ' + ref, async function() {
        var repo = new HeadlessGit();
        await repo.sendCommand(setup + '; git checkout ' + ref);
        expect(repo.gitEngine.exportTree().HEAD.target).toBe('C0');
      });
    });

    it('prefers an exact commit ID containing a caret', async function() {
      var repo = new HeadlessGit();
      await repo.sendCommand('git commit --amend; '.repeat(4) + "git checkout C1'^4");
      expect(repo.gitEngine.exportTree().HEAD.target).toBe("C1'^4");
    });

    it('rejects a malformed suffix on an existing branch', function() {
      return runCommand('git branch fix-1; git checkout fix-1~1x', function(message) {
        expect(message).toBe(intl.str('git-error-exist', { ref: 'fix-1~1x' }));
      });
    });

    it('keeps branch names case sensitive even if they start like commit IDs', function() {
      return runCommand('git branch C1-FIX; git checkout c1-fix~1', function(message) {
        expect(message).toBe(intl.str('git-error-exist', { ref: 'c1-fix~1' }));
      });
    });
  });

  describe('Switches', function() {
    it("to a commit with -d option", function () {
      return expectTreeAsync(
        'git switch -d C0',
        '{"branches":{"main":{"target":"C1","id":"main"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"C0","id":"HEAD"}}'
      );
    });

    it("to a commit with --detach option", function () {
      return expectTreeAsync(
        'git switch --detach C0',
        '{"branches":{"main":{"target":"C1","id":"main"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"C0","id":"HEAD"}}'
      );
    });

    it("detaches HEAD at a branch with --detach option", function () {
      return expectTreeAsync(
        'git switch --detach side',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"C1","id":"HEAD"}}',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
      );
    });

    it("refuses to detach onto a commit without -d / --detach", function () {
      return runCommand('git switch C0', function(commandMsg) {
        expect(commandMsg).toEqual(intl.str(
          'git-error-switch-detach',
          { ref: 'C0' }
        ));
      });
    });

    it("refuses to detach onto a remote branch without -d / --detach", function () {
      return runCommand('git fakeCreateRemote; git switch o/main', function(commandMsg) {
        expect(commandMsg).toEqual(intl.str(
          'git-error-switch-detach',
          { ref: 'o/main' }
        ));
      });
    });

    it("leaves HEAD on the local branch when refusing a remote branch", function () {
      return expectTreeAsync(
        'git fakeCreateRemote; git switch o/main',
        '{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":"o/main"},"o/main":{"target":"C1","id":"o/main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"},"originTree":{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}}'
      );
    });

    it("detaches HEAD at a remote branch with --detach option", function () {
      return expectTreeAsync(
        'git fakeCreateRemote; git switch --detach o/main',
        '{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":"o/main"},"o/main":{"target":"C1","id":"o/main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"C1","id":"HEAD"},"originTree":{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}}'
      );
    });

    it("to a branch", function () {
      return expectTreeAsync(
        'git switch side',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"side","id":"HEAD"}}',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
      );
    });

    it('to a branch with -c option', function() {
      return expectTreeAsync(
        'git switch -c side',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"side","id":"HEAD"}}'
      );
    });

    it('to a branch with --create option', function() {
      return expectTreeAsync(
        'git switch --create side',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"side","id":"HEAD"}}'
      );
    });

    it('to a branch with -C option', function() {
      return expectTreeAsync(
        'git switch -C side',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"side","id":"HEAD"}}',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C0","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
      );
    });

    it('to a branch with -C option and given base branch', function() {
      return expectTreeAsync(
        'git switch -C side main',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"side","id":"HEAD"}}',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C0","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"C0","id":"HEAD"}}'
      );
    });

    it('to a branch with --force-create option', function() {
      return expectTreeAsync(
        'git switch --force-create side',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"side","id":"HEAD"}}',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C0","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
      );
    });

    it('to a branch with --force-create option and given base branch', function() {
      return expectTreeAsync(
        'git switch --force-create side main',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"side","id":"HEAD"}}',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C0","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"C0","id":"HEAD"}}'
      );
    });
  });

  it('Rebases', function() {
    return expectTreeAsync(
      'gc; git checkout -b side C1; gc; git rebase main',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C2%22%2C%22id%22%3A%22main%22%7D%2C%22side%22%3A%7B%22target%22%3A%22C3%27%22%2C%22id%22%3A%22side%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22side%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('Interactive rebase', function() {
    return expectTreeAsync(
      'gc; git checkout -b side C1; gc; git rebase -i main --interactive-test',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C2%22%2C%22id%22%3A%22main%22%7D%2C%22side%22%3A%7B%22target%22%3A%22C3%27%22%2C%22id%22%3A%22side%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22side%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('Interactive rebases with commit re-ordering', function() {
    return expectTreeAsync(
      'gc;gc;git rebase -i C0 --interactive-test C3,C1',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C1%27%22%2C%22id%22%3A%22main%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C3%27%22%7D%2C%22C1%27%22%3A%7B%22parents%22%3A%5B%22C3%27%22%5D%2C%22id%22%3A%22C1%27%22%7D%7D%2C%22tags%22%3A%7B%7D%2C%22HEAD%22%3A%7B%22id%22%3A%22HEAD%22%2C%22target%22%3A%22main%22%7D%7D'
    );
  });

  it('Interactive rebase without explicit order preserves base-to-tip order', function() {
    return expectTreeAsync(
      'gc;gc;git rebase -i C0 --interactive-test',
      '{"branches":{"main":{"target":"C3\'","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C2"],"id":"C3"},"C1\'":{"parents":["C0"],"id":"C1\'"},"C2\'":{"parents":["C1\'"],"id":"C2\'"},"C3\'":{"parents":["C2\'"],"id":"C3\'"}},"tags":{},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('Interactive rebase across a merge diamond matches git rebase without duplicates', async function() {
    var HeadlessGit = require('../src/js/git/headless').HeadlessGit;
    var setup = 'git commit; git checkout -b side; git commit; git checkout main; git commit; ' +
      'git merge side; git checkout -b target C1; git commit; git checkout main';
    var repo = new HeadlessGit();
    await repo.sendCommand(setup);

    var ids = repo.gitEngine.getInteractiveRebaseCommits('target', 'HEAD').map(function(c) {
      return c.get('id');
    });
    expect(ids).toEqual(['C3', 'C4', 'C2']);

    var interactiveRepo = new HeadlessGit();
    await interactiveRepo.sendCommand(setup + '; git rebase -i target --interactive-test');
    var normalRepo = new HeadlessGit();
    await normalRepo.sendCommand(setup + '; git rebase target');
    expect(JSON.parse(decodeURIComponent(interactiveRepo.gitEngine.printTree()))).toEqual(
      JSON.parse(decodeURIComponent(normalRepo.gitEngine.printTree()))
    );
  });

  it('Interactive rebase keeps children before parents when commit IDs are out of order', async function() {
    var HeadlessGit = require('../src/js/git/headless').HeadlessGit;
    var repo = new HeadlessGit();
    await repo.sendCommand(
      'gc; gc; gc; git checkout -b one C1; git cherry-pick C4; git cherry-pick C2; ' +
      'git checkout -b other C4\'; git commit; git merge one'
    );

    var ids = repo.gitEngine.getInteractiveRebaseCommits('C1', 'HEAD').map(function(c) {
      return c.get('id');
    });
    expect(ids).toEqual(['C2\'', 'C5', 'C4\'']);
  });

  it('Interactive rebase completes quickly on a deep ladder of merges', async function() {
    var HeadlessGit = require('../src/js/git/headless').HeadlessGit;
    var cmds = [];
    for (var i = 0; i < 25; i++) {
      cmds.push('git checkout -b b' + i + ' HEAD');
      cmds.push('git commit');
      cmds.push('git checkout main');
      cmds.push('git commit');
      cmds.push('git merge b' + i);
    }
    var repo = new HeadlessGit();
    await repo.sendCommand(cmds.join('; '));

    var commits = repo.gitEngine.getInteractiveRebaseCommits('C0', 'HEAD');
    var ids = commits.map(function(c) { return c.get('id'); });
    expect(ids.length).toBe(51);
    expect(new Set(ids).size).toBe(51);
  });

  it('Rebases reordered commits in their new order', function() {
    return expectTreeAsync(
      'gc;gc;gc;gc;git branch one C1;git branch two C1;git branch three C1;git rebase C2 three;git checkout one;git cherry-pick C4 C3 C2; git checkout two; git cherry-pick C5; git rebase two one',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C5%22%2C%22id%22%3A%22main%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22one%22%3A%7B%22target%22%3A%22C2%27%27%22%2C%22id%22%3A%22one%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22two%22%3A%7B%22target%22%3A%22C5%27%22%2C%22id%22%3A%22two%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22three%22%3A%7B%22target%22%3A%22C2%22%2C%22id%22%3A%22three%22%2C%22remoteTrackingBranchID%22%3Anull%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C4%22%3A%7B%22parents%22%3A%5B%22C3%22%5D%2C%22id%22%3A%22C4%22%7D%2C%22C5%22%3A%7B%22parents%22%3A%5B%22C4%22%5D%2C%22id%22%3A%22C5%22%7D%2C%22C4%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C4%27%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C4%27%22%5D%2C%22id%22%3A%22C3%27%22%7D%2C%22C2%27%22%3A%7B%22parents%22%3A%5B%22C3%27%22%5D%2C%22id%22%3A%22C2%27%22%7D%2C%22C5%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C5%27%22%7D%2C%22C4%27%27%22%3A%7B%22parents%22%3A%5B%22C5%27%22%5D%2C%22id%22%3A%22C4%27%27%22%7D%2C%22C3%27%27%22%3A%7B%22parents%22%3A%5B%22C4%27%27%22%5D%2C%22id%22%3A%22C3%27%27%22%7D%2C%22C2%27%27%22%3A%7B%22parents%22%3A%5B%22C3%27%27%22%5D%2C%22id%22%3A%22C2%27%27%22%7D%7D%2C%22tags%22%3A%7B%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22one%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  })

  it('Switch branch and execute interactive rebase', function() {
    return expectTreeAsync(
      'git branch test;git rebase -i C0 test --interactive-test',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C1%22%2C%22id%22%3A%22main%22%7D%2C%22test%22%3A%7B%22target%22%3A%22C1%27%22%2C%22id%22%3A%22test%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C1%27%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%27%22%7D%7D%2C%22tags%22%3A%7B%7D%2C%22HEAD%22%3A%7B%22id%22%3A%22HEAD%22%2C%22target%22%3A%22test%22%7D%7D'
    );
  });

  it('Reverts', function() {
    return expectTreeAsync(
      'git revert HEAD',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C1%27%22%2C%22id%22%3A%22main%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C1%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C1%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  describe('Cherry-pick of a merge commit', function() {
    var HeadlessGit = require('../src/js/git/headless').HeadlessGit;
    var setup = 'git checkout -b side C1; git commit; git checkout main; git commit; ' +
      'git merge side; git checkout -b target C1; ';

    it('requires a mainline before picking any commit in the list', async function() {
      var repo = new HeadlessGit();
      await repo.sendCommand(setup + 'git cherry-pick C2 C4');
      expect(repo.gitEngine.exportTree().branches.target.target).toBe('C1');
      expect(repo.gitEngine.command.get('error').get('msg')).toBe(
        intl.str('git-error-cherrypick-merge', { commit: 'C4' })
      );
    });

    ['-m 1', '--mainline=2'].forEach(function(option) {
      it('replays the merge as a single-parent commit with ' + option, async function() {
        var repo = new HeadlessGit();
        await repo.sendCommand(setup + 'git cherry-pick ' + option + ' C4');
        var tree = repo.gitEngine.exportTree();
        expect(tree.branches.target.target).toBe("C4'");
        expect(tree.commits["C4'"].parents).toEqual(['C1']);
      });
    });

    it('rejects a missing parent', function() {
      return runCommand(setup + 'git cherry-pick -m 3 C4', function(message) {
        expect(message).toEqual(intl.str('git-error-revert-no-parent', { commit: 'C4', parent: '3' }));
      });
    });

    it('rejects zero as a mainline', function() {
      return runCommand(setup + 'git cherry-pick -m 0 C4', function(message) {
        expect(message).toEqual(intl.str('git-error-options'));
      });
    });

    it('accepts -m 1 on an ordinary commit', async function() {
      var repo = new HeadlessGit();
      await repo.sendCommand(setup + 'git cherry-pick -m 1 C2');
      expect(repo.gitEngine.exportTree().branches.target.target).toBe("C2'");
    });
  });

  describe('Revert of a merge commit', function() {
    var MERGE = 'git checkout -b side C1; git commit; git checkout main; git commit; git merge side; ';

    it('needs -m', function() {
      return runCommand(MERGE + 'git revert HEAD', function(commandMsg) {
        expect(commandMsg).toEqual(intl.str('git-error-revert-merge', { commit: 'C4' }));
      });
    });

    it('works with -m', function() {
      return expectTreeAsync(
        MERGE + 'git revert -m 1 HEAD',
        '{"branches":{"main":{"target":"C4\'","id":"main"},"side":{"target":"C2","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C1"],"id":"C3"},"C4":{"parents":["C3","C2"],"id":"C4"},"C4\'":{"parents":["C4"],"id":"C4\'"}},"HEAD":{"target":"main","id":"HEAD"}}'
      );
    });

    it('rejects a parent the commit does not have', function() {
      return runCommand(MERGE + 'git revert -m 3 HEAD', function(commandMsg) {
        expect(commandMsg).toEqual(intl.str('git-error-revert-no-parent', { commit: 'C4', parent: '3' }));
      });
    });

    it('rejects a parent that is not a number', function() {
      return runCommand(MERGE + 'git revert -m main HEAD', function(commandMsg) {
        expect(commandMsg).toEqual(intl.str('git-error-options'));
      });
    });

    it('reverts nothing when one of the commits is a merge', function() {
      return expectTreeAsync(
        MERGE + 'git revert C3 C4',
        '{"branches":{"main":{"target":"C4","id":"main"},"side":{"target":"C2","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C1"],"id":"C3"},"C4":{"parents":["C3","C2"],"id":"C4"}},"HEAD":{"target":"main","id":"HEAD"}}'
      );
    });
  });

  it('Merges', function() {
    return expectTreeAsync(
      'gc; git checkout -b side C1; gc; git merge main',
      '{"branches":{"main":{"target":"C2","id":"main"},"side":{"target":"C4","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C1"],"id":"C3"},"C4":{"parents":["C2","C3"],"id":"C4"}},"HEAD":{"target":"side","id":"HEAD"}}'
    );
  });

  it('Resets', function() {
    return expectTreeAsync(
      'git commit; git reset HEAD~1',
      '{"branches":{"main":{"target":"C1","id":"main"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('reuses freed commit indices after gc (#1233)', function() {
    return expectTreeAsync(
      'git reset C0; git gc; git commit',
      '{"branches":{"main":{"target":"C1","id":"main"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('Branches', function() {
    return expectTreeAsync(
      'git branch side C0',
      '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C0","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('Branches lowercase', function() {
    return expectTreeAsync(
      'git branch side c0',
      '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C0","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('Deletes branches', function() {
    return expectTreeAsync(
      'git branch side; git branch -d side',
      '{"branches":{"main":{"target":"C1","id":"main"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('Renames current branch with git branch -m <newname>', function() {
    return expectTreeAsync(
      'git checkout -b side; git branch -m topic',
      '{"branches":{"main":{"target":"C1","id":"main"},"topic":{"target":"C1","id":"topic"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"topic","id":"HEAD"}}'
    );
  });

  it('Renames a specified branch with git branch -m <oldname> <newname>', function() {
    return expectTreeAsync(
      'git branch side C0; git branch -m side topic',
      '{"branches":{"main":{"target":"C1","id":"main"},"topic":{"target":"C0","id":"topic"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('Does not rename branch when the destination already exists', function() {
    return expectTreeAsync(
      'git branch side; git branch -m side main',
      '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('Amends commits', function() {
    return expectTreeAsync(
      'git commit --amend',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C1%27%22%2C%22id%22%3A%22main%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C1%27%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  describe('Amending a merge commit', function() {
    var HeadlessGit = require('../src/js/git/headless').HeadlessGit;
    var MERGE = 'git checkout -b side C1; git commit; git checkout main; git commit; git merge side; ';

    it('keeps both parents in order', async function() {
      var repo = new HeadlessGit();
      await repo.sendCommand(MERGE + 'git commit --amend');
      var tree = repo.gitEngine.exportTree();
      expect(tree.branches.main.target).toBe("C4'");
      expect(tree.commits["C4'"].parents).toEqual(['C3', 'C2']);
    });

    it('keeps the merged commits in the history', async function() {
      var repo = new HeadlessGit();
      await repo.sendCommand(MERGE + 'git commit --amend; git commit --amend; git branch -d side; git gc');
      var tree = repo.gitEngine.exportTree();
      expect(Object.keys(tree.commits).sort()).toEqual(['C0', 'C1', 'C2', "C4''", 'C3'].sort());
      expect(tree.commits["C4''"].parents).toEqual(['C3', 'C2']);
    });
  });

  it('Cherry picks', function() {
    return expectTreeAsync(
      'git checkout -b side C0; gc; git cherry-pick C11; git cherry-pick C1',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C1%22%2C%22id%22%3A%22main%22%7D%2C%22side%22%3A%7B%22target%22%3A%22C1%27%22%2C%22id%22%3A%22side%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C1%27%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C1%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22side%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('Range operator is not supported', function() {
    return expectTreeAsync(
      'git checkout -b side C0; git cherry-pick C1..C0',
      '{"branches":{"main":{"target": "C1","id": "main"},"side":{"target":"C0","id": "side"}},"commits":{"C0":{"parents":[],"id": "C0","rootCommit": true},"C1":{"parents":["C0"],"id": "C1"}},"HEAD":{"id": "HEAD","target":"side"}}'
    );
  });

  it('Forces branches', function() {
    return expectTreeAsync(
      'git checkout -b side; git branch -f side C0',
      '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C0","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"side","id":"HEAD"}}'
    );
  });

  it('Rebases only new commits to destination', function() {
    return expectTreeAsync(
      'git checkout -b side C0; gc; gc;git cherry-pick C1;git rebase main',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C1%22%2C%22id%22%3A%22main%22%7D%2C%22side%22%3A%7B%22target%22%3A%22C3%27%22%2C%22id%22%3A%22side%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C1%27%22%3A%7B%22parents%22%3A%5B%22C3%22%5D%2C%22id%22%3A%22C1%27%22%7D%2C%22C2%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%27%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C2%27%22%5D%2C%22id%22%3A%22C3%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22side%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('Moves the branch when all of its commits are already applied', function() {
    return expectTreeAsync(
      'git checkout -b side; git commit; git checkout main; git commit; git cherry-pick side; git rebase main side',
      '{"branches":{"main":{"target":"C2\'","id":"main"},"side":{"target":"C2\'","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C1"],"id":"C3"},"C2\'":{"parents":["C3"],"id":"C2\'"}},"HEAD":{"target":"side","id":"HEAD"}}'
    );
  });

  it('Rebases commits from a merged branch in a stable order', function() {
    return expectTreeAsync(
      'git checkout -b side; git commit; git checkout -b other; git commit; git checkout side; git commit; git merge other; git checkout main; git commit; git rebase main side',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C6%22%2C%22id%22%3A%22main%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22side%22%3A%7B%22target%22%3A%22C3%27%22%2C%22id%22%3A%22side%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22other%22%3A%7B%22target%22%3A%22C3%22%2C%22id%22%3A%22other%22%2C%22remoteTrackingBranchID%22%3Anull%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C4%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C4%22%7D%2C%22C5%22%3A%7B%22parents%22%3A%5B%22C3%22%2C%22C4%22%5D%2C%22id%22%3A%22C5%22%7D%2C%22C6%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C6%22%7D%2C%22C2%27%22%3A%7B%22parents%22%3A%5B%22C6%22%5D%2C%22id%22%3A%22C2%27%22%7D%2C%22C4%27%22%3A%7B%22parents%22%3A%5B%22C2%27%22%5D%2C%22id%22%3A%22C4%27%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C4%27%22%5D%2C%22id%22%3A%22C3%27%22%7D%7D%2C%22tags%22%3A%7B%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22side%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('checks out after a rebase', function() {
    return expectTreeAsync(
      'git commit; git checkout -b bugFix C1; git commit; git rebase main;git checkout main',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C2%22%2C%22id%22%3A%22main%22%7D%2C%22bugFix%22%3A%7B%22target%22%3A%22C3%27%22%2C%22id%22%3A%22bugFix%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('switches after a rebase ', function() {
    return expectTreeAsync(
      'git commit; git switch -c bugFix C1; git commit; git rebase main;git switch main',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C2%22%2C%22id%22%3A%22main%22%7D%2C%22bugFix%22%3A%7B%22target%22%3A%22C3%27%22%2C%22id%22%3A%22bugFix%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('checks out after an interactive rebase', function() {
    return expectTreeAsync(
      'git commit; git checkout -b bugFix C1; git commit; git rebase -i main --interactive-test;git checkout main',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C2%22%2C%22id%22%3A%22main%22%7D%2C%22bugFix%22%3A%7B%22target%22%3A%22C3%27%22%2C%22id%22%3A%22bugFix%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('solves merging level', function() {
    return expectTreeAsync(
      'git checkout -b bugFix;git commit;git checkout main;git commit;git merge bugFix',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C4%22%2C%22id%22%3A%22main%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22bugFix%22%3A%7B%22target%22%3A%22C2%22%2C%22id%22%3A%22bugFix%22%2C%22remoteTrackingBranchID%22%3Anull%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C4%22%3A%7B%22parents%22%3A%5B%22C2%22%2C%22C3%22%5D%2C%22id%22%3A%22C4%22%7D%7D%2C%22tags%22%3A%7B%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('solves rebase level', function() {
    return expectTreeAsync(
      'git checkout -b bugFix;git commit;git checkout main;git commit;git checkout bugFix;git rebase main',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C3%22%2C%22id%22%3A%22main%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22bugFix%22%3A%7B%22target%22%3A%22C2%27%22%2C%22id%22%3A%22bugFix%22%2C%22remoteTrackingBranchID%22%3Anull%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C2%27%22%3A%7B%22parents%22%3A%5B%22C3%22%5D%2C%22id%22%3A%22C2%27%22%7D%7D%2C%22tags%22%3A%7B%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22bugFix%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('solves rebase level with interactive rebase', function() {
    return expectTreeAsync(
      'git checkout -b bugFix;git commit;git checkout main;git commit;git checkout bugFix;git rebase -i main --interactive-test',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C3%22%2C%22id%22%3A%22main%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22bugFix%22%3A%7B%22target%22%3A%22C2%27%22%2C%22id%22%3A%22bugFix%22%2C%22remoteTrackingBranchID%22%3Anull%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C2%27%22%3A%7B%22parents%22%3A%5B%22C3%22%5D%2C%22id%22%3A%22C2%27%22%7D%7D%2C%22tags%22%3A%7B%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22bugFix%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('does a whole bunch of crazy merging', function() {
    return expectTreeAsync(
      'gc;go -b side C1;gc;git merge main;go -b bug main;gc;go -b wut C3;git rebase bug;go side;gc;git rebase wut;git merge C4;go main;git rebase side;go C6;git merge C3\';gb -f wut C8;go bug;git rebase wut',
      '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C7%22%2C%22id%22%3A%22main%22%7D%2C%22side%22%3A%7B%22target%22%3A%22C7%22%2C%22id%22%3A%22side%22%7D%2C%22bug%22%3A%7B%22target%22%3A%22C8%22%2C%22id%22%3A%22bug%22%7D%2C%22wut%22%3A%7B%22target%22%3A%22C8%22%2C%22id%22%3A%22wut%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C4%22%3A%7B%22parents%22%3A%5B%22C2%22%2C%22C3%22%5D%2C%22id%22%3A%22C4%22%7D%2C%22C5%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C5%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C5%22%5D%2C%22id%22%3A%22C3%27%22%7D%2C%22C6%22%3A%7B%22parents%22%3A%5B%22C4%22%5D%2C%22id%22%3A%22C6%22%7D%2C%22C6%27%22%3A%7B%22parents%22%3A%5B%22C3%27%22%5D%2C%22id%22%3A%22C6%27%22%7D%2C%22C7%22%3A%7B%22parents%22%3A%5B%22C4%22%2C%22C6%27%22%5D%2C%22id%22%3A%22C7%22%7D%2C%22C8%22%3A%7B%22parents%22%3A%5B%22C3%27%22%2C%22C6%22%5D%2C%22id%22%3A%22C8%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22bug%22%2C%22id%22%3A%22HEAD%22%7D%7D'
    );
  });

  it('if no-ff is specified, will always make a merge commit', function() {
    return expectTreeAsync(
      'git commit; go -b side HEAD~1; git commit; git merge main; go main; git merge side --no-ff',
      '{"branches":{"main":{"target":"C5","id":"main","remoteTrackingBranchID":null},"side":{"target":"C4","id":"side","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C1"],"id":"C3"},"C4":{"parents":["C2","C3"],"id":"C4"},"C5":{"parents":["C2","C4"],"id":"C5"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('if squash is specified, will always make a squash merge commit', function() {
    return expectTreeAsync(
      'git commit; go -b side HEAD~1; git commit; git merge main; go main; git merge side --squash',
      '{"branches":{"main":{"target":"C5","id":"main","remoteTrackingBranchID":null},"side":{"target":"C4","id":"side","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C1"],"id":"C3"},"C4":{"parents":["C2","C3"],"id":"C4"},"C5":{"parents":["C2"],"id":"C5"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('makes a tag', function() {
    return expectTreeAsync(
      'git tag v1',
      '{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"tags":{"v1":{"target":"C1","id":"v1","type":"tag"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('makes a tag and removes a tag', function() {
    return expectTreeAsync(
      'git tag v1; git tag -d v1',
      '{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"tags":{},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('removes several tags at once', function() {
    return expectTreeAsync(
      'git tag v1 C0; git tag v2; git tag v3; git tag -d v1 v2',
      '{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"tags":{"v3":{"target":"C1","id":"v3","type":"tag"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('makes a tag on another ref', function() {
    return expectTreeAsync(
      'git tag v1 C0',
      '{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"tags":{"v1":{"target":"C0","id":"v1","type":"tag"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('doesn\'t make a tag if ref doesn\'t resolve', function() {
    return expectTreeAsync(
      'git tag v1 foo',
      '{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"tags":{},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('makes tag with relative ref and etc', function() {
    return expectTreeAsync(
      'git tag v1 HEAD~1',
      '{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"tags":{"v1":{"target":"C0","id":"v1","type":"tag"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('makes tag with 3 letters', function() {
    return expectTreeAsync(
      'git tag foo',
      '{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"tags":{"foo":{"target":"C1","id":"foo","type":"tag"}},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('does not make tag if ref does not resolve', function() {
    return expectTreeAsync(
      'git tag foo banana',
      '{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"tags":{},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('should respect second command for -B option', function() {
    return expectTreeAsync(
      'git commit; git checkout -B side C1',
      '{"branches":{"main":{"target":"C2","id":"main","remoteTrackingBranchID":null},"side":{"target":"C1","id":"side","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"}},"tags":{},"HEAD":{"target":"side","id":"HEAD"}}'
    );
  });

  it('will throw error if bad commits given to interactive test', function() {
    return expectTreeAsync(
      'gc; git rebase HEAD~2 -i --interactive-test C2,C100; gc',
      '{"branches":{"main":{"target":"C3","id":"main","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C2"],"id":"C3"}},"tags":{},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('can handle slashes and dashes in branch names but doesn\'t allow o/', function() {
    return expectTreeAsync(
      'git branch foo/bar; git commit; git checkout foo/bar; gc; go main; git merge foo/bar; go foo/bar; git checkout -b bar-baz; git commit; git branch o/foo',
      '{"branches":{"main":{"target":"C4","id":"main","remoteTrackingBranchID":null},"foo/bar":{"target":"C3","id":"foo/bar","remoteTrackingBranchID":null},"bar-baz":{"target":"C5","id":"bar-baz","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"},"C3":{"parents":["C1"],"id":"C3"},"C4":{"parents":["C2","C3"],"id":"C4"},"C5":{"parents":["C3"],"id":"C5"}},"tags":{},"HEAD":{"target":"bar-baz","id":"HEAD"}}'
    );
  });

  it('the regex allows for multiple dashes but not in a row', function() {
    return expectTreeAsync(
      'git branch foo-bar-banana-baz; gc; git branch foo----bar//baz',
      '{"branches":{"main":{"target":"C2","id":"main","remoteTrackingBranchID":null},"foo-bar-b":{"target":"C1","id":"foo-bar-b","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"}},"tags":{},"HEAD":{"target":"main","id":"HEAD"}}'
    );
  });

  it('allows single-character branch names', function() {
    return expectTreeAsync(
      'git branch b; git checkout -b x',
      '{"branches":{"main":{"target":"C1","id":"main"},"b":{"target":"C1","id":"b"},"x":{"target":"C1","id":"x"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"x","id":"HEAD"}}'
    );
  });

  describe('RevList', function() {

    it('requires at least 1 argument', function() {
      return runCommand('git rev-list', function(commandMsg) {
        expect(commandMsg).toEqual(intl.str(
          'git-error-args-few',
          {
            lower: 1,
            what: 'with git rev-list'
          }
        ));
      });
    });

    describe('supports', function() {
      var SETUP = 'git co -b left C0; gc; git merge main; git co -b right C0; gc; git merge main; git co -b all left; git merge right; ';

      it('single included revision', function() {
        return runCommand(SETUP + 'git rev-list all', function(commandMsg) {
          expect(commandMsg).toBe('C6\nC5\nC4\nC3\nC2\nC1\nC0\n');
        });
      });

      it('single excluded revision', function() {
        return runCommand(SETUP + 'git rev-list all ^right', function(commandMsg) {
          expect(commandMsg).toBe('C6\nC3\nC2\n');
        });
      });

      it('multiple included revisions', function() {
        return runCommand(SETUP + 'git rev-list right left', function(commandMsg) {
          expect(commandMsg).toBe('C5\nC4\nC3\nC2\nC1\nC0\n');
        });
      });

      it('multiple excluded revisions', function() {
        return runCommand(SETUP + 'git rev-list all ^right ^left', function(commandMsg) {
          expect(commandMsg).toBe('C6\n');
        });
      });

      it('range between branches', function() {
        return runCommand(SETUP + 'git rev-list left..right', function(commandMsg) {
          expect(commandMsg).toBe('C5\nC4\n');
        });
      });

      it('range between commits', function() {
        return runCommand(SETUP + 'git rev-list C3..C5', function(commandMsg) {
          expect(commandMsg).toBe('C5\nC4\n');
        });
      });
    });
  });

  describe('Log supports', function() {
    var SETUP = 'git co -b left C0; gc; git merge main; git co -b right C0; gc; git merge main; git co -b all left; git merge right; ';

    it('implied HEAD', function() {
      return runCommand(SETUP + '; git co right; git log', function(commandMsg) {
        expect(commandMsg).toContain('Commit: C0\n');
        expect(commandMsg).toContain('Commit: C1\n');
        expect(commandMsg).not.toContain('Commit: C2\n');
        expect(commandMsg).not.toContain('Commit: C3\n');
        expect(commandMsg).toContain('Commit: C4\n');
        expect(commandMsg).toContain('Commit: C5\n');
        expect(commandMsg).not.toContain('Commit: C6\n');
      });
    });

    it('single included revision', function() {
      return runCommand(SETUP + 'git log right', function(commandMsg) {
        expect(commandMsg).toContain('Commit: C0\n');
        expect(commandMsg).toContain('Commit: C1\n');
        expect(commandMsg).not.toContain('Commit: C2\n');
        expect(commandMsg).not.toContain('Commit: C3\n');
        expect(commandMsg).toContain('Commit: C4\n');
        expect(commandMsg).toContain('Commit: C5\n');
        expect(commandMsg).not.toContain('Commit: C6\n');
      });
    });

    it('single excluded revision', function() {
      return runCommand(SETUP + 'git log all ^right', function(commandMsg) {
        expect(commandMsg).not.toContain('Commit: C0\n');
        expect(commandMsg).not.toContain('Commit: C1\n');
        expect(commandMsg).toContain('Commit: C2\n');
        expect(commandMsg).toContain('Commit: C3\n');
        expect(commandMsg).not.toContain('Commit: C4\n');
        expect(commandMsg).not.toContain('Commit: C5\n');
        expect(commandMsg).toContain('Commit: C6\n');
      });
    });

    it('multiple included revisions', function() {
      return runCommand(SETUP + 'git log right left', function(commandMsg) {
        expect(commandMsg).toContain('Commit: C0\n');
        expect(commandMsg).toContain('Commit: C1\n');
        expect(commandMsg).toContain('Commit: C2\n');
        expect(commandMsg).toContain('Commit: C3\n');
        expect(commandMsg).toContain('Commit: C4\n');
        expect(commandMsg).toContain('Commit: C5\n');
        expect(commandMsg).not.toContain('Commit: C6\n');
      });
    });

    it('topological order after a rebase', function() {
      // Reproduces issue #1392 -- rebased commits C2' and C3' must show
      // up above the commits they were replayed onto, even though their
      // IDs "sort" lower than C4 / C5
      var REBASE_SETUP = 'git co -b bugFix; gc; gc; git co main; gc; gc; ' +
        'git co bugFix; git rebase main; ';
      return runCommand(REBASE_SETUP + 'git log', function(commandMsg) {
        var order = commandMsg.match(/Commit: [^<\n]+/g).map(function(line) {
          return line.replace('Commit: ', '');
        });
        expect(order).toEqual(["C3'", "C2'", 'C5', 'C4', 'C1', 'C0']);
      });
    });

    it('multiple excluded revisions', function() {
      return runCommand(SETUP + 'git log all ^right ^left', function(commandMsg) {
        expect(commandMsg).not.toContain('Commit: C0\n');
        expect(commandMsg).not.toContain('Commit: C1\n');
        expect(commandMsg).not.toContain('Commit: C2\n');
        expect(commandMsg).not.toContain('Commit: C3\n');
        expect(commandMsg).not.toContain('Commit: C4\n');
        expect(commandMsg).not.toContain('Commit: C5\n');
        expect(commandMsg).toContain('Commit: C6\n');
      });
    });
  });

  describe('Describe', function() {
    it('counts the commits on top of the tag', function() {
      return runCommand('git tag v1 C1; git commit; git commit; git describe', function(commandMsg) {
        expect(commandMsg).toBe('v1-2-gC3');
      });
    });

    it('prints only the tag when the commit is tagged', function() {
      return runCommand('git tag v1; git describe', function(commandMsg) {
        expect(commandMsg).toBe('v1');
      });
    });

    it('counts a commit reachable through both parents of a merge once', function() {
      return runCommand('git tag v1 C0; git checkout -b side C1; git commit; git checkout main; git commit; git merge side; git describe', function(commandMsg) {
        expect(commandMsg).toBe('v1-4-gC4');
      });
    });

    it('counts merged commits that are not reachable from the tag', function() {
      return runCommand('git checkout -b side C1; git commit; git checkout main; git commit; git tag v1 C3; git merge side; git describe', function(commandMsg) {
        expect(commandMsg).toBe('v1-2-gC4');
      });
    });

    it('prefers the higher-ID tag across a merge diamond', function() {
      return runCommand(
        'git checkout -b side C1; git commit; git tag v1; git checkout main; git commit; git tag v2; git merge side; git describe',
        function(commandMsg) {
          expect(commandMsg).toBe('v2-2-gC4');
        }
      );
    });

    it('completes quickly on a deep ladder of merges', async function() {
      var HeadlessGit = require('../src/js/git/headless').HeadlessGit;
      var cmds = [];
      for (var i = 0; i < 25; i++) {
        cmds.push('git checkout -b b' + i + ' HEAD');
        cmds.push('git commit');
        cmds.push('git checkout main');
        cmds.push('git commit');
        cmds.push('git merge b' + i);
      }
      var repo = new HeadlessGit();
      await repo.sendCommand(cmds.join('; '));

      var noTagMsg;
      try {
        repo.gitEngine.describe('HEAD');
      } catch (e) {
        noTagMsg = e.getMsg();
      }
      expect(noTagMsg).toBe('Fatal: no tags found upstream');

      await repo.sendCommand('git tag v1 C0');
      var taggedMsg;
      try {
        repo.gitEngine.describe('HEAD');
      } catch (e) {
        taggedMsg = e.getMsg();
      }
      expect(taggedMsg).toBe('v1-76-gC76');
    });
  });

  describe ('Git rebase onto', function () {
    it('rebase onto with two arguments', function() {
      return expectTreeAsync(
        'git commit; git commit; git switch -c F1 main~2; git commit; git commit; git switch -c F2; git commit; git commit; git rebase --onto main F1;',
        '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C3%22%2C%22id%22%3A%22main%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22F1%22%3A%7B%22target%22%3A%22C5%22%2C%22id%22%3A%22F1%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22F2%22%3A%7B%22target%22%3A%22C7%27%22%2C%22id%22%3A%22F2%22%2C%22remoteTrackingBranchID%22%3Anull%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C4%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C4%22%7D%2C%22C5%22%3A%7B%22parents%22%3A%5B%22C4%22%5D%2C%22id%22%3A%22C5%22%7D%2C%22C6%22%3A%7B%22parents%22%3A%5B%22C5%22%5D%2C%22id%22%3A%22C6%22%7D%2C%22C7%22%3A%7B%22parents%22%3A%5B%22C6%22%5D%2C%22id%22%3A%22C7%22%7D%2C%22C6%27%22%3A%7B%22parents%22%3A%5B%22C3%22%5D%2C%22id%22%3A%22C6%27%22%7D%2C%22C7%27%22%3A%7B%22parents%22%3A%5B%22C6%27%22%5D%2C%22id%22%3A%22C7%27%22%7D%7D%2C%22tags%22%3A%7B%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22F2%22%2C%22id%22%3A%22HEAD%22%7D%7D'
      );
    });

    it('rebase onto with three arguments', function() {
      return expectTreeAsync(
        'git commit; git commit; git switch -c F1 main~2; git commit; git commit; git switch -c F2; git commit; git commit; git checkout C1; git rebase --onto main F1 F2;',
        '%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C3%22%2C%22id%22%3A%22main%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22F1%22%3A%7B%22target%22%3A%22C5%22%2C%22id%22%3A%22F1%22%2C%22remoteTrackingBranchID%22%3Anull%7D%2C%22F2%22%3A%7B%22target%22%3A%22C7%27%22%2C%22id%22%3A%22F2%22%2C%22remoteTrackingBranchID%22%3Anull%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C4%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C4%22%7D%2C%22C5%22%3A%7B%22parents%22%3A%5B%22C4%22%5D%2C%22id%22%3A%22C5%22%7D%2C%22C6%22%3A%7B%22parents%22%3A%5B%22C5%22%5D%2C%22id%22%3A%22C6%22%7D%2C%22C7%22%3A%7B%22parents%22%3A%5B%22C6%22%5D%2C%22id%22%3A%22C7%22%7D%2C%22C6%27%22%3A%7B%22parents%22%3A%5B%22C3%22%5D%2C%22id%22%3A%22C6%27%22%7D%2C%22C7%27%22%3A%7B%22parents%22%3A%5B%22C6%27%22%5D%2C%22id%22%3A%22C7%27%22%7D%7D%2C%22tags%22%3A%7B%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22F2%22%2C%22id%22%3A%22HEAD%22%7D%7D'
      );
    });

    it('rebase onto with no commits to replay', function() {
      return expectTreeAsync(
        'git branch side; git commit; git rebase --onto side main main',
        '{"branches":{"main":{"target":"C1","id":"main"},"side":{"target":"C1","id":"side"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"}},"HEAD":{"target":"main","id":"HEAD"}}'
      );
    });

    it('rebase onto fast forward', function() {
      return expectTreeAsync(
        'git switch -c F1; git commit; git rebase --onto F1 main;',
        '{"branches":{"main":{"target":"C1","id":"main","remoteTrackingBranchID":null},"F1":{"target":"C2","id":"F1","remoteTrackingBranchID":null}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2"}},"tags":{},"HEAD":{"target":"F1","id":"HEAD"}}'
      );
    });
  });
});
