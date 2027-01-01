var modalA11y = require('../src/js/util/modalA11y');

function fakeEl(classes) {
  var attrs = {};
  return {
    classList: {
      contains: function(name) {
        return classes.indexOf(name) !== -1;
      }
    },
    hasAttribute: function(name) {
      return Object.prototype.hasOwnProperty.call(attrs, name);
    },
    setAttribute: function(name, value) {
      attrs[name] = String(value);
    },
    removeAttribute: function(name) {
      delete attrs[name];
    },
    getAttribute: function(name) {
      return Object.prototype.hasOwnProperty.call(attrs, name) ? attrs[name] : null;
    }
  };
}

describe('modal accessibility', function() {
  it('marks a hidden modal inert and aria-hidden', function() {
    var modal = fakeEl(['modalView', 'box']);

    modalA11y.setModalHidden(modal);

    expect(modal.hasAttribute('inert')).toBe(true);
    expect(modal.getAttribute('aria-hidden')).toBe('true');
  });

  it('restores a shown modal', function() {
    var modal = fakeEl(['modalView']);
    modalA11y.setModalHidden(modal);

    modalA11y.setModalShown(modal);

    expect(modal.hasAttribute('inert')).toBe(false);
    expect(modal.getAttribute('aria-hidden')).toBe('false');
  });

  it('does not rewrite the inert attribute when the modal is already hidden', function() {
    var modal = fakeEl(['modalView']);
    var inertWrites = 0;
    var setAttribute = modal.setAttribute;
    modal.setAttribute = function(name, value) {
      if (name === 'inert') { inertWrites++; }
      setAttribute(name, value);
    };

    modalA11y.setModalHidden(modal);
    modalA11y.setModalHidden(modal);

    expect(inertWrites).toBe(1);
  });

  it('makes non-modal body children inert while a modal is shown', function() {
    var modal = fakeEl(['modalView']);
    var sibling = fakeEl(['box']);
    var otherModal = fakeEl(['modalView']);

    modalA11y.setBackgroundInert([modal, sibling, otherModal], true);

    expect(sibling.hasAttribute('inert')).toBe(true);
    expect(modal.hasAttribute('inert')).toBe(false);
    expect(otherModal.hasAttribute('inert')).toBe(false);

    modalA11y.setBackgroundInert([modal, sibling, otherModal], false);

    expect(sibling.hasAttribute('inert')).toBe(false);
  });

  it('reports whether another modal is still shown', function() {
    var hiding = fakeEl(['modalView', 'show']);
    var stillShown = fakeEl(['modalView', 'show']);
    var sibling = fakeEl(['box']);

    expect(modalA11y.hasOtherShownModal([hiding, stillShown, sibling], hiding))
      .toBe(true);
    expect(modalA11y.hasOtherShownModal([hiding, sibling], hiding))
      .toBe(false);
  });

  it('keeps a hidden modal inert across a hide/show/hide cycle', function() {
    var modal = fakeEl(['modalView']);

    modalA11y.setModalHidden(modal);
    modalA11y.setModalShown(modal);
    modalA11y.setModalHidden(modal);

    expect(modal.hasAttribute('inert')).toBe(true);
    expect(modal.getAttribute('aria-hidden')).toBe('true');
  });

  it('tolerates a missing modal element', function() {
    expect(function() {
      modalA11y.setModalHidden(null);
      modalA11y.setModalShown(undefined);
      modalA11y.setBackgroundInert(null, true);
    }).not.toThrow();
  });
});
