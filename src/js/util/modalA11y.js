// Accessibility state for modal dialogs.
//
// A ModalView is hidden by fading its opacity to 0 (see `.modalView` in
// src/style/main.css) but the element stays in the DOM, so its content stays
// in the accessibility tree and in the tab order -- the "Select a level"
// dialog was announced by screen readers even while closed (issue #960).
// These helpers toggle the `inert` attribute and `aria-hidden` so a hidden
// modal is out of reach until it is actually shown again.

function isModalView(el) {
  return !!(el && el.classList && el.classList.contains('modalView'));
}

function setInert(el, inert) {
  if (!el) { return; }
  if (inert) {
    if (!el.hasAttribute('inert')) { el.setAttribute('inert', ''); }
  } else if (el.hasAttribute('inert')) {
    el.removeAttribute('inert');
  }
}

function setContentsInert(modalEl, inert) {
  if (!modalEl || !modalEl.children) { return; }
  Array.from(modalEl.children).forEach(function(child) {
    setInert(child, inert);
  });
}

// A modal that is fully hidden (at construction and once the fade-out is
// over) is inert and aria-hidden: no focus targets, nothing for a screen
// reader to announce.
function setModalHidden(modalEl) {
  if (!modalEl) { return; }
  setInert(modalEl, true);
  modalEl.setAttribute('aria-hidden', 'true');
}

// A closing modal fades out for 700ms (`.transitionOpacityLinear`). Mark its
// dialog contents inert right away, but leave the backdrop element itself
// interactive until toggleZ(false) runs: while the dimmed overlay is still on
// screen it must keep intercepting pointer clicks so they cannot reach the
// page behind it.
function setModalClosing(modalEl) {
  if (!modalEl) { return; }
  setInert(modalEl, false);
  setContentsInert(modalEl, true);
  modalEl.setAttribute('aria-hidden', 'true');
}

// Showing a modal restores its own content; everything outside it (except
// other modal views, which may be stacked) is marked inert separately with
// setBackgroundInert.
function setModalShown(modalEl) {
  if (!modalEl) { return; }
  setContentsInert(modalEl, false);
  setInert(modalEl, false);
  modalEl.setAttribute('aria-hidden', 'false');
}

function setBackgroundInert(bodyChildren, inert) {
  Array.from(bodyChildren || []).forEach(function(child) {
    if (isModalView(child)) { return; }
    setInert(child, inert);
  });
}

function otherShownModal(bodyChildren, modalEl) {
  var shown = Array.from(bodyChildren || []).filter(function(child) {
    return child !== modalEl &&
      isModalView(child) &&
      child.classList.contains('show');
  });
  return shown.length ? shown[shown.length - 1] : null;
}

// True while some other modal view is still on screen, so hiding one dialog
// does not make the page behind a stacked dialog reachable again.
function hasOtherShownModal(bodyChildren, modalEl) {
  return !!otherShownModal(bodyChildren, modalEl);
}

// The element that had focus before a dialog opened, if any. A dialog opened
// with nothing focused (activeElement is body) has no opener to return to.
function getOpener(doc) {
  doc = doc || (typeof document !== 'undefined' ? document : null);
  if (!doc) { return null; }
  var active = doc.activeElement;
  if (!active || active === doc.body || active === doc.documentElement) { return null; }
  return active;
}

function canFocus(el) {
  if (!el || typeof el.focus !== 'function') { return false; }
  if (el.isConnected === false) { return false; }
  if (el.disabled) { return false; }
  if (el.closest && el.closest('[inert]')) { return false; }
  return true;
}

// Closing a dialog drops keyboard focus when the focused control becomes
// inert, even though another (stacked) dialog is still open. Put focus back
// on the opener saved when the dialog was shown, or on the remaining shown
// dialog if the opener is gone. Returns whether focus was placed.
function restoreFocus(opener, bodyChildren, closingModal) {
  if (canFocus(opener)) {
    opener.focus({ preventScroll: true });
    return true;
  }
  var remaining = otherShownModal(bodyChildren, closingModal);
  if (canFocus(remaining)) {
    remaining.focus({ preventScroll: true });
    return true;
  }
  return false;
}

module.exports = {
  setModalHidden: setModalHidden,
  setModalClosing: setModalClosing,
  setModalShown: setModalShown,
  setBackgroundInert: setBackgroundInert,
  hasOtherShownModal: hasOtherShownModal,
  getOpener: getOpener,
  restoreFocus: restoreFocus
};
