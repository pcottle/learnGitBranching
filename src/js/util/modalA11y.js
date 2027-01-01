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

// Hidden modals are inert and aria-hidden: no focus targets, nothing for a
// screen reader to announce.
function setModalHidden(modalEl) {
  if (!modalEl) { return; }
  setInert(modalEl, true);
  modalEl.setAttribute('aria-hidden', 'true');
}

// Showing a modal restores its own content; everything outside it (except
// other modal views, which may be stacked) is marked inert separately with
// setBackgroundInert.
function setModalShown(modalEl) {
  if (!modalEl) { return; }
  setInert(modalEl, false);
  modalEl.setAttribute('aria-hidden', 'false');
}

function setBackgroundInert(bodyChildren, inert) {
  Array.from(bodyChildren || []).forEach(function(child) {
    if (isModalView(child)) { return; }
    setInert(child, inert);
  });
}

// True while some other modal view is still on screen, so hiding one dialog
// does not make the page behind a stacked dialog reachable again.
function hasOtherShownModal(bodyChildren, modalEl) {
  return Array.from(bodyChildren || []).some(function(child) {
    return child !== modalEl &&
      isModalView(child) &&
      child.classList.contains('show');
  });
}

module.exports = {
  setModalHidden: setModalHidden,
  setModalShown: setModalShown,
  setBackgroundInert: setBackgroundInert,
  hasOtherShownModal: hasOtherShownModal
};
