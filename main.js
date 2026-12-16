// Builds the home slideshow, the Works grid and the larger view from paintings.js.
(function () {
  const IMG_DIR = "images/";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Home page slideshow (photos listed under SLIDESHOW in paintings.js) ----
  const hero = document.getElementById("hero");
  if (hero && typeof SLIDESHOW !== "undefined") {
    const caption = document.getElementById("hero-caption");
    SLIDESHOW.forEach((s, i) => {
      const img = document.createElement("img");
      img.src = IMG_DIR + "commissions/" + s.image;
      img.alt = (s.caption || "Painting") + " by Mark Sherman";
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
      if (caption) caption.textContent = SLIDESHOW[current].caption || "";
    };
    show(0);
    if (!reduceMotion && SLIDESHOW.length > 1) setInterval(() => show(current + 1), 5500);
  }

  // ---- Works gallery and full-screen viewer ----
  const grid = document.getElementById("grid");
  const lb = document.getElementById("lightbox");
  const metaText = p => [p.size, p.status === "sold" ? "Sold" : ""].filter(Boolean).join(" · ");
  let shown = 0;

  function openPainting(i) {
    shown = (i + PAINTINGS.length) % PAINTINGS.length;
    const p = PAINTINGS[shown];
    const img = document.getElementById("lb-img");
    img.src = IMG_DIR + p.image;
    img.alt = p.title + ", watercolor by Mark Sherman";
    document.getElementById("lb-title").textContent = p.title;
    document.getElementById("lb-meta").textContent = metaText(p);
    if (!lb.open) lb.showModal();
  }

  if (grid && typeof PAINTINGS !== "undefined") {
    PAINTINGS.forEach((p, i) => {
      // Each painting: the picture (click for a larger view), then title and size underneath.
      // Rows line up like a gallery wall: each picture gets width in proportion to its shape.
      const fig = document.createElement("figure");
      fig.className = "gallery-card";
      const btn = document.createElement("button");
      btn.className = "gallery-item";
      btn.setAttribute("aria-label", p.title + ", see larger");
      const img = document.createElement("img");
      img.src = IMG_DIR + p.image;
      img.alt = p.title + ", watercolor by Mark Sherman";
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
      fig.append(btn, cap);
      grid.appendChild(fig);
      setShape();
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

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
