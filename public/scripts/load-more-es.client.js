function initLoadMore() {
  const list = document.getElementById('blog-list');
  if (!list || list.dataset.loadMore) return;
  list.dataset.loadMore = 'on';
  const items = Array.from(list.children);
  const INITIAL = 5;
  const storageKey = 'blog-revealed:' + location.pathname;
  let revealed = Math.max(INITIAL, Number(sessionStorage.getItem(storageKey)) || 0);
  let revealing = false;

  items.forEach((item, i) => {
    if (i >= revealed) item.style.display = 'none';
  });

  if (items.length > revealed) {
    const css = document.createElement('style');
    css.textContent =
      '.blog-item-enter{opacity:0;transform:translateY(10px)}' +
      '.blog-item-reveal{opacity:1;transform:none;transition:opacity 2s ease,transform 2s ease}' +
      '@keyframes blog-dots{0%,100%{opacity:.2}50%{opacity:1}}' +
      '.blog-loading{text-align:center;padding:1.5rem 0;color:#bbb;letter-spacing:.4em;font-size:1.1rem;animation:blog-dots 1.4s ease-in-out infinite}';
    document.head.appendChild(css);

    const loader = document.createElement('div');
    loader.className = 'blog-loading';
    loader.textContent = '···';
    list.after(loader);

    const sentinel = document.createElement('div');
    loader.after(sentinel);

    function revealOne() {
      // The pending timeout can fire after navigating away.
      if (!list.isConnected) return;
      if (revealed >= items.length) {
        loader.remove();
        sentinel.remove();
        observer.disconnect();
        return;
      }
      revealing = true;
      const item = items[revealed++];
      sessionStorage.setItem(storageKey, String(revealed));
      item.classList.add('blog-item-enter');
      item.style.display = '';
      item.getBoundingClientRect(); // force reflow so initial state is registered
      requestAnimationFrame(() => {
        item.classList.add('blog-item-reveal');
        setTimeout(() => { item.classList.remove('blog-item-enter', 'blog-item-reveal'); }, 2200);
        setTimeout(() => {
          revealing = false;
          if (sentinel.getBoundingClientRect().top < window.innerHeight + 200) revealOne();
        }, 500);
      });
    }

    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !revealing) revealOne();
    }, { rootMargin: '0px 0px 200px 0px' });

    observer.observe(sentinel);

    document.addEventListener('astro:before-swap', () => {
      observer.disconnect();
      css.remove();
    }, { once: true });
  }
}

// after-swap runs before the scroll position is restored on "back";
// page-load covers the first visit, when this script is loaded after the swap.
document.addEventListener('astro:after-swap', initLoadMore);
document.addEventListener('astro:page-load', initLoadMore);
