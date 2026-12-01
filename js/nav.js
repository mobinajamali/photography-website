/* Drops a top-level Videography link left behind by an older main.js. */
(function () {
  function ensure() {
    const list = document.querySelector(".site-nav > ul");
    if (!list) return;
    list.querySelectorAll('a[href="films.html"]').forEach((a) => {
      if (a.parentElement) a.parentElement.remove();
    });
    const file = location.pathname.split("/").pop() || "index.html";
    if (file === "work.html" || file === "films.html") {
      const work = list.querySelector('a[href="work.html"]');
      if (work) work.setAttribute("aria-current", "page");
    }
  }

  function start() {
    ensure();
    new MutationObserver(ensure).observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
