// Once the hero has finished typing, each sentence shows its own photo:
// on hover or keyboard focus with a mouse, on tap with a touch screen.
export function enableHeroHover(
  image: HTMLImageElement,
  items: [Element | null | undefined, string][],
  restingSrc: string,
) {
  let pending = 0;
  let active: HTMLElement | null = null;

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
    showPhoto(restingSrc);
  };

  for (const [item, src] of items) {
    if (!(item instanceof HTMLElement)) continue;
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
  }
}
