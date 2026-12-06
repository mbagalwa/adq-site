(() => {
  const markLoaded = (media) => {
    media.classList.add("media-loaded");
  };

  document.querySelectorAll(".media").forEach((media) => {
    const full = media.querySelector(".media-full");
    if (!full) {
      markLoaded(media);
      return;
    }

    if (full.complete && full.naturalWidth > 0) {
      markLoaded(media);
      return;
    }

    full.addEventListener("load", () => markLoaded(media), { once: true });
    full.addEventListener("error", () => markLoaded(media), { once: true });
  });
})();
