// Each sentence of the hero shows its own photo once it has been typed:
// on hover or keyboard focus with a mouse, on tap with a touch screen.
// While a sentence is active, its photo wins over the typing animation.
export function createHeroHover(image: HTMLImageElement) {
  let pending = 0;
  let active: HTMLElement | null = null;
  // The photo the animation wants to show; it is what stays when nothing is active.
  let base = image.getAttribute("src") ?? "";

  const showPhoto = (src: string) => {
    window.clearTimeout(pending);
    if (image.getAttribute("src") === src) {
      image.classList.remove("opacity-0");
      return;
    }
    image.classList.add("opacity-0");
    pending = window.setTimeout(() => {
      image.setAttribute("src", src);
      image.classList.remove("opacity-0");
    }, 120);
  };

  const activate = (item: HTMLElement) => {
    active?.classList.remove("is-active");
    active = item;
    item.classList.add("is-active");
    showPhoto(item.dataset.heroPhoto!);
  };

  const release = (item: HTMLElement) => {
    if (active !== item) return;
    item.classList.remove("is-active");
    active = null;
    showPhoto(base);
  };

  return {
    setBase(src: string) {
      base = src;
      if (!active) showPhoto(src);
    },

    add(item: Element | null | undefined, src: string) {
      if (!(item instanceof HTMLElement)) return;
      item.dataset.heroPhoto = src;
      item.classList.add("hero-photo-item");
      item.tabIndex = 0;
      new Image().src = src; // preload, so the first change is not blank

      // A touch also fires pointer events; there the photo must stay until the next tap.
      item.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && activate(item));
      item.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && release(item));
      item.addEventListener("click", () => activate(item));
      item.addEventListener("focus", () => activate(item));
      item.addEventListener("blur", () => release(item));

      // A mouse already resting here does not fire pointerenter.
      if (window.matchMedia("(hover: hover)").matches && item.matches(":hover")) activate(item);
    },
  };
}
