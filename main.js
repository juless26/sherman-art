// Builds the home slideshow, the Works grid and the larger view from paintings.js.
(function () {
  const IMG_DIR = "images/";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Home page slideshow (photos listed under SLIDESHOW in paintings.js) ----
  const hero = document.getElementById("hero");
  if (hero && typeof SLIDESHOW !== "undefined") {
    SLIDESHOW.forEach((s, i) => {
      const img = document.createElement("img");
      img.src = IMG_DIR + s.image;
      img.alt = (s.alt || "Painting") + " by Mark Sherman";
      img.className = "hero-slide" + (i === 0 ? " is-active" : "");
      img.loading = i === 0 ? "eager" : "lazy";
      hero.appendChild(img);
    });
    let current = 0;
    const show = n => {
      const slides = hero.querySelectorAll(".hero-slide");
      if (!slides.length) return;
      slides[current].classList.remove("is-active");
      current = (n + slides.length) % slides.length;
      slides[current].classList.add("is-active");
    };
    show(0);
    if (!reduceMotion && SLIDESHOW.length > 1) setInterval(() => show(current + 1), 4000);
  }

  // ---- Works gallery and full-screen viewer ----
  const grid = document.getElementById("grid");
  const lb = document.getElementById("lightbox");
  const metaText = p => [p.size, p.status === "sold" ? "Sold" : ""].filter(Boolean).join(" · ");

  // Works For Sale uses the FOR_SALE list; Works uses PAINTINGS. A menu link such as
  // for-sale.html?category=lighthouses shows only the paintings in that category.
  const allPaintings = !grid ? [] : grid.dataset.list === "for-sale" ? FOR_SALE : PAINTINGS;
  const category = new URLSearchParams(location.search).get("category");
  const inMenu = category && CATEGORIES[category];
  const list = inMenu ? allPaintings.filter(p => p.category.split(" ").includes(category)) : allPaintings;
  const altText = p => (p.alt || p.title) + ", watercolor by Mark Sherman";
  let shown = 0;

  function openPainting(i) {
    shown = (i + list.length) % list.length;
    const p = list[shown];
    const img = document.getElementById("lb-img");
    img.src = IMG_DIR + p.image;
    img.alt = altText(p);
    document.getElementById("lb-title").textContent = p.title;
    document.getElementById("lb-meta").textContent = metaText(p);
    if (!lb.open) lb.showModal();
  }

  if (grid) {
    if (inMenu) {
      const heading = document.getElementById("category-title");
      heading.textContent = CATEGORIES[category];
      heading.hidden = false;
      document.title = CATEGORIES[category] + " | " + document.title;
      const page = location.pathname.split("/").pop().replace(/\.html$/, "");
      document.querySelectorAll(".nav-menu a").forEach(a => {
        if (a.getAttribute("href") === page + ".html?category=" + category) a.setAttribute("aria-current", "page");
      });
    }
    if (!list.length) {
      const none = document.createElement("p");
      none.className = "gallery-empty";
      none.textContent = "No paintings in this category right now.";
      grid.appendChild(none);
    }
    list.forEach((p, i) => {
      // Each painting: the picture (click for a larger view), then title and size underneath.
      // Rows line up like a gallery wall: each picture gets width in proportion to its shape.
      const fig = document.createElement("figure");
      fig.className = "gallery-card";
      const btn = document.createElement("button");
      btn.className = "gallery-item";
      btn.setAttribute("aria-label", (p.title || p.alt) + ", see larger");
      const img = document.createElement("img");
      img.loading = "lazy";
      if (p.shape) fig.style.setProperty("--ar", p.shape); // known shape, so rows don't jump while photos load
      img.alt = altText(p);
      const setShape = () => img.naturalWidth && fig.style.setProperty("--ar", (img.naturalWidth / img.naturalHeight).toFixed(3));
      img.addEventListener("load", setShape);
      btn.appendChild(img);
      btn.addEventListener("click", () => openPainting(i));
      const cap = document.createElement("figcaption");
      cap.className = "gallery-caption";
      const t = document.createElement("span");
      t.className = "gallery-title";
      t.textContent = p.title;
      const m = document.createElement("span");
      m.className = "gallery-meta";
      m.textContent = metaText(p);
      cap.append(t, m);
      fig.append(btn);
      if (p.title || metaText(p)) fig.append(cap); // no caption when the title and size are unknown
      grid.appendChild(fig);
      setShape();
    });
    // Load each photo at the size it shows on this screen: the small copy when that is enough, the large one when it isn't.
    const px = (long, ar) => Math.round(ar >= 1 ? long : long * ar);
    grid.querySelectorAll(".gallery-item img").forEach((img, i) => {
      const p = list[i];
      if (p.thumb && p.shape) {
        img.sizes = Math.ceil(img.closest(".gallery-card").clientWidth) + "px";
        img.srcset = IMG_DIR + p.thumb + " " + px(p.shape > 2 ? 1600 : 900, p.shape) + "w, " + IMG_DIR + p.image + " " + px(p.shape > 2 ? 2600 : 2000, p.shape) + "w";
      }
      img.src = IMG_DIR + (p.thumb || p.image);
    });
  }

  if (lb) {
    document.getElementById("lightbox-close").addEventListener("click", () => lb.close());
    document.getElementById("lb-prev").addEventListener("click", () => openPainting(shown - 1));
    document.getElementById("lb-next").addEventListener("click", () => openPainting(shown + 1));
    lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
    // Swipe left or right on a phone to move between paintings
    let startX = null;
    lb.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) openPainting(shown + (dx < 0 ? 1 : -1));
      startX = null;
    });
    document.addEventListener("keydown", e => {
      if (!lb.open) return;
      if (e.key === "ArrowLeft") openPainting(shown - 1);
      if (e.key === "ArrowRight") openPainting(shown + 1);
    });
  }

  // ---- Pull-down menus. Hover opens them with a mouse (styles.css); the arrow button opens them by tap or keyboard. ----
  const toggles = document.querySelectorAll(".nav-toggle");
  const closeMenus = except => toggles.forEach(t => { if (t !== except) t.setAttribute("aria-expanded", "false"); });
  toggles.forEach(t => t.addEventListener("click", () => {
    closeMenus(t);
    t.setAttribute("aria-expanded", t.getAttribute("aria-expanded") === "true" ? "false" : "true");
  }));
  document.addEventListener("click", e => { if (!e.target.closest(".nav-group")) closeMenus(); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const open = document.querySelector('.nav-toggle[aria-expanded="true"]');
    closeMenus();
    if (open) open.focus();
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
