var util = require('../src/js/util');

describe('focusWithoutScrolling', function() {
  it('focuses the element without scrolling it into view', function() {
    var calls = [];
    var el = {
      focus: function(options) {
        calls.push(options);
      }
    };

    util.focusWithoutScrolling(el);

    expect(calls).toEqual([{ preventScroll: true }]);
  });

  it('does nothing when the element is missing', function() {
    expect(function() {
      util.focusWithoutScrolling(null);
    }).not.toThrow();
  });
});
