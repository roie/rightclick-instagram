function enableRightClick() {
  document.querySelectorAll("li img").forEach((img) => {
    if (img.dataset.unshielded) return;
    img.style.position = "relative";
    img.style.zIndex = "9999";
    img.style.pointerEvents = "auto";
    img.dataset.unshielded = "true";
  });
}

enableRightClick();
new MutationObserver(enableRightClick).observe(document.body, {
  childList: true,
  subtree: true,
});
