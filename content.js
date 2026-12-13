// Shorts No Scroll
// Blocks every way of moving to the next/previous Short while on /shorts/ pages.
// Scrolling inside the comments / description panels still works.

(function () {
  "use strict";

  const onShorts = () => location.pathname.startsWith("/shorts");

  // Areas where scrolling should still work normally
  const ALLOWED_SCROLL_AREAS = [
    "ytd-engagement-panel-section-list-renderer",
    "ytd-comments",
    "#comments",
    "ytd-shorts-comments-panel",
    "ytd-menu-popup-renderer",
    "tp-yt-paper-dialog",
  ].join(",");

  const isTyping = (el) =>
    el &&
    (el.tagName === "INPUT" ||
      el.tagName === "TEXTAREA" ||
      el.isContentEditable);

  const inAllowedArea = (el) =>
    el instanceof Element && el.closest(ALLOWED_SCROLL_AREAS);

  const block = (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
  };

  // Mouse wheel / trackpad
  window.addEventListener(
    "wheel",
    (e) => {
      if (!onShorts() || inAllowedArea(e.target)) return;
      block(e);
    },
    { capture: true, passive: false }
  );

  // Keyboard: arrows, page up/down, j/k-style navigation keys
  const NAV_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown"]);
  window.addEventListener(
    "keydown",
    (e) => {
      if (!onShorts()) return;
      if (isTyping(e.target) || inAllowedArea(e.target)) return;
      if (NAV_KEYS.has(e.key)) block(e);
    },
    true
  );

  // Touch swipes (touch laptops, m.youtube.com, device emulation)
  window.addEventListener(
    "touchmove",
    (e) => {
      if (!onShorts() || inAllowedArea(e.target)) return;
      block(e);
    },
    { capture: true, passive: false }
  );

  // Remove Shorts shelves from the home page and other feeds
  let scheduled = false;

  function removeShorts() {
    scheduled = false;
    document.querySelectorAll("[is-shorts]").forEach((el) => {
      // Remove the wrapper section too, so no empty gap is left
      (el.closest("ytd-rich-section-renderer") || el).remove();
    });
  }

  // new MutationObserver(() => {
  //   if (!scheduled) {
  //     scheduled = true;
  //     requestAnimationFrame(removeShorts); // throttle so it doesn't run on every tiny DOM change
  //   }
  // }).observe(document.documentElement, { childList: true, subtree: true });
})();
