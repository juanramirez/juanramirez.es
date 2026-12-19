// Blog index: five posts per page; the buttons replace the visible ones.
const PER_PAGE = 5;
const LIST_URL_KEY = "blog-list-url:";

function pageFromUrl() {
  return Number(new URLSearchParams(location.search).get("page")) || 1;
}

function initList() {
  const list = document.getElementById("blog-list");
  const nav = document.querySelector<HTMLElement>("[data-blog-pagination]");
  if (!list || !nav || nav.dataset.ready) return;
  nav.dataset.ready = "on";

  const items = Array.from(list.children) as HTMLElement[];
  const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const newer = nav.querySelector<HTMLButtonElement>("[data-newer]")!;
  const more = nav.querySelector<HTMLButtonElement>("[data-more]")!;
  let page = 1;

  const show = (wanted: number) => {
    page = Math.min(Math.max(1, Math.trunc(wanted)), pages);
    items.forEach((item, i) => {
      item.hidden = Math.floor(i / PER_PAGE) !== page - 1;
    });
    list.dataset.page = String(page);
    newer.hidden = page === 1;
    more.hidden = page === pages;

    const url = new URL(location.href);
    if (page === 1) url.searchParams.delete("page");
    else url.searchParams.set("page", String(page));
    // Keep the state the router stored in this history entry.
    history.replaceState(history.state, "", url);
    sessionStorage.setItem(LIST_URL_KEY + url.pathname, url.pathname + url.search);
  };

  const turn = (step: number) => {
    show(page + step);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  // The "Blog" breadcrumb returns to the first page of the list.
  document.querySelector<HTMLAnchorElement>("a[data-blog-home]")?.addEventListener("click", (event) => {
    event.preventDefault();
    show(1);
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  newer.addEventListener("click", () => turn(-1));
  more.addEventListener("click", () => turn(1));

  show(pageFromUrl());
}

// "Back to blog" returns to the page of the list the reader came from.
function initBackLink() {
  const link = document.querySelector<HTMLAnchorElement>("a[data-blog-back]");
  if (!link) return;
  const saved = sessionStorage.getItem(LIST_URL_KEY + link.pathname);
  if (saved) link.href = saved;
}

function init() {
  initList();
  initBackLink();
}

// after-swap runs before the scroll position is restored on "back";
// page-load covers the first visit, when this script is loaded after the swap.
document.addEventListener("astro:after-swap", init);
document.addEventListener("astro:page-load", init);
