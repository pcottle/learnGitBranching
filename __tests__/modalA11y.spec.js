var modalA11y = require('../src/js/util/modalA11y');

function fakeEl(classes, children) {
  var attrs = {};
  return {
    children: children || [],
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

function fakeFocusable(classes, options) {
  options = options || {};
  var el = fakeEl(classes);
  el.focusCalls = [];
  el.focus = function(opts) {
    el.focusCalls.push(opts);
  };
  if ('isConnected' in options) { el.isConnected = options.isConnected; }
  if (options.inertAncestor) {
    el.closest = function(selector) {
      return selector === '[inert]' ? {} : null;
    };
  }
  return el;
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

  it('keeps the backdrop interactive while a closing modal fades out', function() {
    var content = fakeEl(['contentHolder']);
    var modal = fakeEl(['modalView'], [content]);

    modalA11y.setModalClosing(modal);

    expect(modal.hasAttribute('inert')).toBe(false);
    expect(content.hasAttribute('inert')).toBe(true);
    expect(modal.getAttribute('aria-hidden')).toBe('true');

    modalA11y.setModalShown(modal);

    expect(content.hasAttribute('inert')).toBe(false);
    expect(modal.hasAttribute('inert')).toBe(false);
    expect(modal.getAttribute('aria-hidden')).toBe('false');
  });

  it('makes the whole modal inert once the fade-out is over', function() {
    var content = fakeEl(['contentHolder']);
    var modal = fakeEl(['modalView'], [content]);

    modalA11y.setModalClosing(modal);
    modalA11y.setModalHidden(modal);

    expect(modal.hasAttribute('inert')).toBe(true);
    expect(modal.getAttribute('aria-hidden')).toBe('true');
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
    var content = fakeEl(['contentHolder']);
    var modal = fakeEl(['modalView'], [content]);

    modalA11y.setModalHidden(modal);
    modalA11y.setModalShown(modal);
    modalA11y.setModalClosing(modal);
    modalA11y.setModalHidden(modal);

    expect(modal.hasAttribute('inert')).toBe(true);
    expect(modal.getAttribute('aria-hidden')).toBe('true');
  });

  it('restores focus to the opener when a dialog closes', function() {
    var opener = fakeFocusable();
    var modal = fakeEl(['modalView']);

    expect(modalA11y.restoreFocus(opener, [modal], modal)).toBe(true);
    expect(opener.focusCalls).toEqual([{ preventScroll: true }]);
  });

  it('falls back to the remaining dialog when the opener is gone', function() {
    var goneOpener = fakeFocusable([], { isConnected: false });
    var remaining = fakeFocusable(['modalView', 'show']);
    var closing = fakeEl(['modalView']);

    expect(modalA11y.restoreFocus(goneOpener, [remaining, closing], closing)).toBe(true);
    expect(goneOpener.focusCalls).toEqual([]);
    expect(remaining.focusCalls).toEqual([{ preventScroll: true }]);
  });

  it('does not restore focus into an inert opener', function() {
    var inertOpener = fakeFocusable([], { inertAncestor: true });
    var remaining = fakeFocusable(['modalView', 'show']);
    var closing = fakeEl(['modalView']);

    expect(modalA11y.restoreFocus(inertOpener, [remaining, closing], closing)).toBe(true);
    expect(inertOpener.focusCalls).toEqual([]);
    expect(remaining.focusCalls).toEqual([{ preventScroll: true }]);
  });

  it('leaves focus alone when there is no opener and no other dialog', function() {
    var closing = fakeEl(['modalView']);

    expect(modalA11y.restoreFocus(null, [closing], closing)).toBe(false);
  });

  it('treats a body-level active element as no opener', function() {
    var body = { tagName: 'BODY' };
    var doc = { body: body, documentElement: { tagName: 'HTML' }, activeElement: body };
    expect(modalA11y.getOpener(doc)).toBe(null);

    var input = { tagName: 'INPUT' };
    doc.activeElement = input;
    expect(modalA11y.getOpener(doc)).toBe(input);
  });

  it('tolerates a missing modal element', function() {
    expect(function() {
      modalA11y.setModalHidden(null);
      modalA11y.setModalClosing(undefined);
      modalA11y.setModalShown(undefined);
      modalA11y.setBackgroundInert(null, true);
      modalA11y.restoreFocus(null, null, null);
    }).not.toThrow();
  });
});
