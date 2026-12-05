const ICONS = {
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h2.5V4.5H14c-2.8 0-4.5 1.8-4.5 4.6V11H7v3.5h2.5V21H13v-6.5h2.6l.5-3.5H13V9.2c0-.7.4-1.2 1-1.2z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3.5" y="9" width="3.5" height="11.5"/><circle cx="5.25" cy="5.25" r="2"/><path d="M10 9h3.3v1.6c.6-1 1.9-1.9 3.8-1.9 3.2 0 3.9 2.1 3.9 4.9v6.9h-3.5v-6.1c0-1.4-.3-2.7-1.9-2.7s-2.1 1.2-2.1 2.7v6.1H10z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24"><path d="M3.8 20.2l1.3-4A8.3 8.3 0 1 1 8 19z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path fill="currentColor" d="M9.4 7.9c.3-.5 1-.5 1.2 0l.7 1.6c.1.3 0 .6-.2.9l-.5.5c.6 1.3 1.6 2.3 2.9 2.9l.5-.5c.2-.2.6-.3.9-.2l1.6.7c.5.2.5.9 0 1.2-1 .7-2.2.9-3.3.4-2.1-1-3.8-2.7-4.8-4.8-.5-1.1-.3-2.3 1-2.7z"/></svg>`,
};

const ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12h16M14 6l6 6-6 6"/></svg>`;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const NAV = [
  { label: "Home", href: "index.html" },
  { label: "Work", href: "work.html" },
  { label: "About", href: "about.html" },
  { label: "Testimonials", href: "testimonials.html" },
  { label: "Contact", href: "contact.html" },
];

// Filled from the JSON files in content/, which are edited at /admin.
let SITE, CONTENT, PROJECTS;

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const slugify = (s) =>
  String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function loadContent() {
  const get = (path) =>
    fetch(path, { cache: "no-cache" }).then((r) => {
      if (!r.ok) throw new Error(path);
      return r.json();
    });
  const [home, about, contact, testimonials, partners, projects, films] = await Promise.all(
    ["home", "about", "contact", "testimonials", "partners", "projects", "films"].map((f) =>
      get(`/content/${f}.json`).catch(() => (f === "films" ? { films: [] } : Promise.reject()))
    )
  );
  const c = contact;
  CONTENT = {
    home,
    about,
    home_quotes: home.quotes,
    testimonials: testimonials.testimonials,
    partners: partners.partners,
    films: films.films,
  };
  SITE = {
    name: "Mussa Uwitonze",
    tagline: "Photography",
    email: c.email,
    phone: c.phone,
    phoneHref: c.phone.replace(/[^\d+]/g, ""),
    location: c.location,
    socials: Object.fromEntries(
      ["instagram", "facebook", "linkedin", "whatsapp"].filter((k) => c[k]).map((k) => [k, c[k]])
    ),
  };
  PROJECTS = (projects.projects || [])
    .filter((p) => p.photos && p.photos.length)
    .map((p) => ({ ...p, slug: p.slug || slugify(p.title) }));
}

function fillEditable() {
  const lookup = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), CONTENT);
  document.querySelectorAll("[data-edit]").forEach((el) => {
    const value = lookup(el.dataset.edit);
    if (value) el.textContent = value;
  });
  document.querySelectorAll('[data-edit="about.story"]').forEach((el) => {
    const phrase = "Through the Eyes of Children";
    const text = el.textContent;
    const at = text.indexOf(phrase);
    if (at === -1) return;
    const link = document.createElement("a");
    link.href = "https://www.camerakids.photos/musa-portfolio";
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = phrase;
    el.replaceChildren(
      document.createTextNode(text.slice(0, at)),
      link,
      document.createTextNode(text.slice(at + phrase.length))
    );
  });
  document.querySelectorAll("[data-edit-src]").forEach((el) => {
    const value = lookup(el.dataset.editSrc);
    if (value) el.src = value;
  });
}

function currentPage() {
  const file = location.pathname.split("/").pop();
  return file === "" ? "index.html" : file;
}

function socialLinks() {
  return Object.entries(SITE.socials)
    .map(
      ([key, url]) =>
        `<li><a href="${url}" target="_blank" rel="noopener" aria-label="${key}">${ICONS[key]}</a></li>`
    )
    .join("");
}

function renderHeader() {
  const page = currentPage();
  const links = NAV
    .map((item) => {
      const current = item.href === page || (item.href === "work.html" && page === "films.html");
      return `<li><a href="${item.href}"${current ? ' aria-current="page"' : ""}>${item.label}</a></li>`;
    })
    .join("");

  return `
    <header class="site-header">
      <a href="index.html" class="brand">
        <span class="brand-name">${SITE.name}</span>
        <span class="brand-tag">${SITE.tagline}</span>
      </a>
      <nav class="site-nav" aria-label="Main">
        <ul>${links}</ul>
        <div class="nav-extra">
          <a href="mailto:${SITE.email}">${SITE.email}</a>
          <ul class="socials">${socialLinks()}</ul>
        </div>
      </nav>
      <button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span></button>
    </header>`;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="footer-top container">
        <a href="index.html" class="brand">
          <span class="brand-name">${SITE.name}</span>
          <span class="brand-tag">${SITE.tagline}</span>
        </a>
        <ul class="footer-contact">
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></li>
        </ul>
        <ul class="socials">${socialLinks()}</ul>
      </div>
      <div class="footer-bottom container">
        <p>&copy; ${new Date().getFullYear()} ${SITE.name}</p>
        <a href="#top" class="to-top">Back to top</a>
      </div>
    </footer>`;
}

function initShell() {
  document.body.id = "top";
  document.body.insertAdjacentHTML("afterbegin", renderHeader());
  document.body.insertAdjacentHTML("beforeend", renderFooter());

  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.querySelector(".menu-toggle");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  document.querySelectorAll(".site-nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
}

function initHero() {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;

  const HERO_SLIDES = CONTENT.home.hero_slides || [];
  const slides = hero.querySelector(".hero-slides");
  slides.innerHTML = HERO_SLIDES.map(
    (s, i) => `<div class="hero-slide${i === 0 ? " is-active" : ""}"><img src="${esc(s.image)}" alt="${esc(s.alt)}"${i ? ' loading="lazy"' : ""}></div>`
  ).join("");

  const bars = hero.querySelector(".hero-progress");
  bars.innerHTML = HERO_SLIDES.map((_, i) => `<button aria-label="Show slide ${i + 1}"><span></span></button>`).join("");

  let index = 0;
  let timer;
  const show = (i) => {
    index = (i + HERO_SLIDES.length) % HERO_SLIDES.length;
    slides.querySelectorAll(".hero-slide").forEach((el, n) => el.classList.toggle("is-active", n === index));
    bars.querySelectorAll("button").forEach((el, n) => el.classList.toggle("is-active", n === index));
  };
  const start = () => {
    clearInterval(timer);
    if (!reducedMotion) timer = setInterval(() => show(index + 1), 6000);
  };

  bars.querySelectorAll("button").forEach((btn, i) =>
    btn.addEventListener("click", () => {
      show(i);
      start();
    })
  );
  show(0);
  start();
}

function projectMeta(p) {
  return esc([p.client, p.location, p.year].filter(Boolean).join(" · "));
}

function projectCard(p) {
  return `
    <a class="work-card reveal" href="project.html?p=${encodeURIComponent(p.slug)}">
      <div class="work-media"><img src="${esc(p.photos[0].image)}" alt="${esc(p.title)}" loading="lazy"></div>
      <div class="work-caption">
        <span class="work-title">${esc(p.title)}</span>
        <span class="work-place">${projectMeta(p)}</span>
      </div>
    </a>`;
}

function initProjects() {
  const featured = document.querySelector("[data-featured]");
  if (featured) featured.innerHTML = PROJECTS.filter((p) => p.featured).slice(0, 4).map(projectCard).join("");

  const grid = document.querySelector("[data-projects]");
  if (grid) grid.innerHTML = PROJECTS.map(projectCard).join("");
}

function initProjectPage() {
  const page = document.querySelector("[data-project]");
  if (!page) return;

  const slug = new URLSearchParams(location.search).get("p");
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) {
    location.replace("work.html");
    return;
  }

  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  document.title = `${p.title} | ${SITE.name} Photography`;

  page.innerHTML = `
    <section class="page-hero">
      <div class="container project-head">
        <a href="work.html" class="text-link">All work</a>
        <h1 class="display">${esc(p.title)}</h1>
        ${projectMeta(p) ? `<p class="project-meta">${projectMeta(p)}</p>` : ""}
        ${String(p.text || "")
          .split(/\n\s*\n/)
          .filter((t) => t.trim())
          .map((t) => `<p class="project-text">${esc(t.trim())}</p>`)
          .join("")}
      </div>
    </section>
    <section class="container project-photos">
      ${p.photos
        .map(
          (ph, i) => `
        <figure class="project-photo reveal" data-index="${i}">
          <div class="project-photo-media"><img src="${esc(ph.image)}" alt="${esc(ph.caption || p.title)}" loading="${i < 2 ? "eager" : "lazy"}"></div>
          ${ph.caption ? `<figcaption>${esc(ph.caption)}</figcaption>` : ""}
        </figure>`
        )
        .join("")}
    </section>
    <section class="container project-next">
      <a href="project.html?p=${encodeURIComponent(next.slug)}">
        <span class="work-place">Next project</span>
        <span class="display">${esc(next.title)}</span>
      </a>
    </section>`;

  const figures = [...page.querySelectorAll(".project-photo")];
  initLightbox(
    figures,
    p.photos.map((ph) => ({ src: ph.image, title: p.title, caption: ph.caption }))
  );
}

function initLightbox(triggers, items) {
  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" hidden>
      <button class="lb-close" aria-label="Close">&times;</button>
      <button class="lb-prev" aria-label="Previous">${ARROW}</button>
      <figure><img alt=""><figcaption></figcaption></figure>
      <button class="lb-next" aria-label="Next">${ARROW}</button>
    </div>`
  );

  const box = document.querySelector(".lightbox");
  const img = box.querySelector("img");
  const cap = box.querySelector("figcaption");
  let pos = 0;

  const render = () => {
    const item = items[pos];
    img.src = item.src;
    img.alt = item.caption || item.title;
    cap.textContent = item.caption || "";
  };
  const open = (i) => {
    pos = i;
    render();
    box.hidden = false;
    document.body.classList.add("no-scroll");
  };
  const close = () => {
    box.hidden = true;
    document.body.classList.remove("no-scroll");
  };
  const step = (d) => {
    pos = (pos + d + items.length) % items.length;
    render();
  };

  triggers.forEach((el, i) => el.addEventListener("click", () => open(i)));
  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", () => step(-1));
  box.querySelector(".lb-next").addEventListener("click", () => step(1));
  box.addEventListener("click", (e) => e.target === box && close());
  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
}

function testimonialMarkup(t) {
  return `
    <blockquote class="testimonial">
      <p>${esc(t.quote)}</p>
      <footer>
        <span class="t-name">${esc(t.name)}</span>
        <span class="t-role">${esc([t.role, t.org].filter(Boolean).join(", "))}</span>
      </footer>
    </blockquote>`;
}

function homeQuoteMarkup(t) {
  return `
    <blockquote class="testimonial">
      ${t.logo ? `<img class="t-logo" src="${esc(t.logo)}" alt="${esc(t.org)}">` : ""}
      <p>&ldquo;${esc(t.quote)}&rdquo;</p>
      <footer>
        <span class="t-name">${esc(t.name || t.org)}</span>
        <span class="t-role">${esc([t.role, t.name ? t.org : ""].filter(Boolean).join(", "))}</span>
        ${t.source ? `<a class="t-source" href="${esc(t.source)}" target="_blank" rel="noopener">Read the full story</a>` : ""}
      </footer>
    </blockquote>`;
}

function initTestimonials() {
  const TESTIMONIALS = CONTENT.testimonials || [];
  const HOME_QUOTES = CONTENT.home_quotes || [];
  const grid = document.querySelector("[data-testimonials-grid]");
  if (grid) grid.innerHTML = TESTIMONIALS.map(testimonialMarkup).join("");

  const slider = document.querySelector("[data-testimonials-slider]");
  if (!slider) return;

  const track = slider.querySelector(".t-track");
  const dots = slider.querySelector(".t-dots");
  track.innerHTML = HOME_QUOTES.map(homeQuoteMarkup).join("");
  dots.innerHTML = HOME_QUOTES.map((_, i) => `<button aria-label="Show testimonial ${i + 1}"></button>`).join("");

  const items = [...track.children];
  if (items.length < 2) {
    items[0]?.classList.add("is-active");
    slider.querySelector(".t-controls").hidden = true;
    return;
  }
  let index = 0;
  let timer;
  const show = (i) => {
    index = (i + items.length) % items.length;
    items.forEach((el, n) => el.classList.toggle("is-active", n === index));
    [...dots.children].forEach((el, n) => el.classList.toggle("is-active", n === index));
  };
  const start = () => {
    clearInterval(timer);
    if (!reducedMotion) timer = setInterval(() => show(index + 1), 7000);
  };

  slider.querySelector(".t-prev").addEventListener("click", () => (show(index - 1), start()));
  slider.querySelector(".t-next").addEventListener("click", () => (show(index + 1), start()));
  [...dots.children].forEach((d, i) => d.addEventListener("click", () => (show(i), start())));
  slider.addEventListener("mouseenter", () => clearInterval(timer));
  slider.addEventListener("mouseleave", start);
  show(0);
  start();
}

function initPartners() {
  document.querySelectorAll("[data-partners]").forEach((el) => {
    el.innerHTML = (CONTENT.partners || []).map((p) =>
      p.logo
        ? `<li><img src="${esc(p.logo)}" alt="${esc(p.name)}" title="${esc(p.name)}" loading="lazy"></li>`
        : `<li class="partner-text">${esc(p.name)}</li>`
    ).join("");
  });
}

// Accepts a bare YouTube ID or any YouTube or Vimeo link.
function filmEmbedUrl(film) {
  const link = String(film.link || film.youtube || "").trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(link)) return `https://www.youtube-nocookie.com/embed/${link}`;
  const yt = link.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vimeo = link.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}${vimeo[2] ? `?h=${vimeo[2]}` : ""}`;
  return "";
}

function filmMedia(film) {
  const embed = filmEmbedUrl(film);
  if (embed) {
    return `<iframe src="${embed}" title="${esc(film.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`;
  }
  if (!film.file) return "";
  return `<video controls preload="metadata"${film.poster ? ` poster="${esc(film.poster)}"` : ""}><source src="${esc(film.file)}" type="video/mp4"></video>`;
}

function initFilms() {
  const list = document.querySelector("[data-films]");
  if (!list) return;
  list.innerHTML = (CONTENT.films || [])
    .filter((film) => filmMedia(film))
    .map(
      (film) => `
      <article class="film reveal">
        ${filmMedia(film)}
        <h2 class="film-title">${esc(film.title)}</h2>
      </article>`
    )
    .join("");
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const note = form.querySelector(".form-note");
    const button = form.querySelector("button[type=submit]");
    if (data._honey) {
      form.reset();
      note.textContent = "Your message has been sent.";
      return;
    }

    const subject = `${data.type || "Enquiry"} from ${data.name}${data.org ? ` (${data.org})` : ""}`;
    button.disabled = true;
    note.textContent = "Sending…";

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(SITE.email)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Name: data.name,
          Email: data.email,
          Organisation: data.org || "",
          Enquiry: data.type || "",
          Message: data.message,
          _subject: subject,
          _replyto: data.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (/activation/i.test(result.message || "")) {
        note.textContent = `One step left: open the activation email sent to ${SITE.email} and click the link. Then send this message again.`;
        return;
      }
      if (!response.ok || result.success === false || result.success === "false") {
        throw new Error(result.message || "Send failed");
      }
      form.reset();
      note.textContent = "Your message has been sent.";
    } catch {
      note.textContent = `The message could not be sent. Please email ${SITE.email} directly.`;
    } finally {
      button.disabled = false;
    }
  });
}

function initContactDetails() {
  document.querySelectorAll("[data-email]").forEach((a) => {
    a.href = `mailto:${SITE.email}`;
    a.textContent = SITE.email;
  });
  document.querySelectorAll("[data-phone]").forEach((a) => {
    a.href = `tel:${SITE.phoneHref}`;
    a.textContent = SITE.phone;
  });
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

loadContent().then(() => {
  initShell();
  fillEditable();
  initHero();
  initProjects();
  initProjectPage();
  initFilms();
  initTestimonials();
  initPartners();
  initContactForm();
  initContactDetails();
  initReveal();
});
