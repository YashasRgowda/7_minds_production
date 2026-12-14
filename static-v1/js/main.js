/* 7minds Production — interactions */
(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WHATSAPP = "917892418750";

  /* ---------- Preloader ---------- */
  let loaded = false;
  const finishLoading = () => {
    if (loaded) return;
    loaded = true;
    body.classList.add("is-loaded");
    setTimeout(() => body.classList.remove("is-loading"), 900);
    startHero();
  };
  const heroFirst = new Image();
  heroFirst.src = "assets/img/hero-palace.webp";
  const minTime = new Promise((r) => setTimeout(r, reduceMotion ? 0 : 1700));
  const imgReady = new Promise((r) => { heroFirst.onload = heroFirst.onerror = r; });
  Promise.all([minTime, imgReady]).then(finishLoading);
  setTimeout(finishLoading, 4500); // safety net

  /* ---------- Header ---------- */
  const header = $(".header");
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 60);
    const pastHero = y > window.innerHeight * 0.9;
    header.classList.toggle("is-hidden", pastHero && y > lastY + 4 && !body.classList.contains("menu-open"));
    if (y < lastY - 4 || !pastHero) header.classList.remove("is-hidden");
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu ---------- */
  const burger = $(".burger");
  const menu = $("#menu");
  const setMenu = (open) => {
    body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", String(!open));
  };
  burger.addEventListener("click", () => setMenu(!body.classList.contains("menu-open")));
  $$(".menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Hero slideshow ---------- */
  const slides = $$(".hero__slide");
  const current = $(".hero__current");
  const bar = $(".hero__bar span");
  let idx = 0;
  let heroTimer;
  function showSlide(n) {
    slides[idx].classList.remove("is-active");
    idx = (n + slides.length) % slides.length;
    slides[idx].classList.add("is-active");
    current.textContent = String(idx + 1).padStart(2, "0");
    bar.classList.remove("run");
    void bar.offsetWidth;
    bar.classList.add("run");
  }
  function startHero() {
    if (heroTimer || slides.length < 2) return;
    bar.classList.add("run");
    heroTimer = setInterval(() => showSlide(idx + 1), 6000);
  }

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- Parallax quote ---------- */
  const quote = $(".quote");
  const quoteBg = $(".quote__bg");
  if (quote && !reduceMotion) {
    let ticking = false;
    const parallax = () => {
      const r = quote.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) {
        const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        quoteBg.style.transform = `translate3d(0, ${p * -12}%, 0)`;
      }
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { requestAnimationFrame(parallax); ticking = true; }
    }, { passive: true });
    parallax();
  }

  /* ---------- Marquee (duplicate for seamless loop) ---------- */
  const track = $(".marquee__track");
  if (track) track.innerHTML += track.innerHTML;

  /* ---------- Gallery: filter + staggered reveal ---------- */
  const figures = $$(".gallery figure");
  const gio = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = `${(Number(e.target.dataset.i) % 3) * 0.12}s`;
          e.target.classList.add("is-in");
          gio.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  figures.forEach((f, i) => { f.dataset.i = i; gio.observe(f); });

  $$(".filters button").forEach((btn) =>
    btn.addEventListener("click", () => {
      $$(".filters button").forEach((b) => b.classList.toggle("is-active", b === btn));
      const cat = btn.dataset.filter;
      figures.forEach((f, i) => {
        const show = cat === "all" || f.dataset.cat === cat;
        f.classList.toggle("is-hidden", !show);
        if (show) {
          f.classList.remove("is-in");
          f.style.transitionDelay = `${(i % 6) * 0.06}s`;
          requestAnimationFrame(() => requestAnimationFrame(() => f.classList.add("is-in")));
        }
      });
    })
  );

  /* ---------- Lightbox ---------- */
  const lb = $(".lightbox");
  const lbImg = $(".lightbox__img");
  const lbCount = $(".lightbox__count");
  let lbList = [];
  let lbIdx = 0;
  const lbShow = (n) => {
    lbIdx = (n + lbList.length) % lbList.length;
    const img = $("img", lbList[lbIdx]);
    lbImg.style.opacity = 0;
    setTimeout(() => {
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbImg.onload = () => (lbImg.style.opacity = 1);
    }, 150);
    lbCount.textContent = `${String(lbIdx + 1).padStart(2, "0")} / ${String(lbList.length).padStart(2, "0")}`;
  };
  const lbOpen = (fig) => {
    lbList = figures.filter((f) => !f.classList.contains("is-hidden"));
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    body.classList.add("lb-open");
    lbShow(lbList.indexOf(fig));
    $(".lightbox__close").focus();
  };
  const lbClose = () => {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    body.classList.remove("lb-open");
  };
  figures.forEach((f) => {
    f.tabIndex = 0;
    f.addEventListener("click", () => lbOpen(f));
    f.addEventListener("keydown", (e) => { if (e.key === "Enter") lbOpen(f); });
  });
  $(".lightbox__close").addEventListener("click", lbClose);
  $(".lightbox__prev").addEventListener("click", () => lbShow(lbIdx - 1));
  $(".lightbox__next").addEventListener("click", () => lbShow(lbIdx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lbClose(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { lbClose(); setMenu(false); }
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "ArrowRight") lbShow(lbIdx + 1);
    if (e.key === "ArrowLeft") lbShow(lbIdx - 1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) lbShow(lbIdx + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------- Testimonials ---------- */
  const notes = $$(".note");
  const count = $(".notes__count b");
  let nIdx = 0;
  let nTimer;
  const showNote = (n) => {
    notes[nIdx].classList.remove("is-active");
    nIdx = (n + notes.length) % notes.length;
    notes[nIdx].classList.add("is-active");
    count.textContent = String(nIdx + 1).padStart(2, "0");
  };
  const autoNotes = () => { clearInterval(nTimer); nTimer = setInterval(() => showNote(nIdx + 1), 8000); };
  $(".notes__prev").addEventListener("click", () => { showNote(nIdx - 1); autoNotes(); });
  $(".notes__next").addEventListener("click", () => { showNote(nIdx + 1); autoNotes(); });
  autoNotes();

  /* ---------- FAQ: one open at a time ---------- */
  const details = $$(".faq details");
  details.forEach((d) =>
    d.addEventListener("toggle", () => {
      if (d.open) details.forEach((o) => o !== d && (o.open = false));
    })
  );

  /* ---------- Enquiry form → WhatsApp ---------- */
  const form = $("#enquiry-form");
  const note = $(".form__note");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const names = (data.get("names") || "").trim();
    const phone = (data.get("phone") || "").trim();
    form.names.classList.toggle("is-invalid", !names);
    form.phone.classList.toggle("is-invalid", !phone);
    if (!names || !phone) {
      note.textContent = "Please share your names and a phone number so we can reach you.";
      return;
    }
    note.textContent = "";
    const services = data.getAll("services").join(", ") || "Not sure yet";
    const date = data.get("date")
      ? new Date(data.get("date")).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
      : "To be decided";
    const msg = [
      "Hello 7minds! We'd love to enquire about our wedding.",
      "",
      `Names: ${names}`,
      `Phone: ${phone}`,
      `Wedding date: ${date}`,
      `City / Venue: ${(data.get("venue") || "").trim() || "To be decided"}`,
      `Interested in: ${services}`,
      data.get("message") ? `\nOur story: ${data.get("message").trim()}` : "",
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  /* ---------- Footer year ---------- */
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();
})();
