/* =========================================================
   SINAN — Graphic Designer Portfolio
   main.js
   ========================================================= */

/* ---------- 1. YOUR DETAILS (edit these) ---------- */
const CONFIG = {
  whatsapp: "917510744344",        // WhatsApp number with country code, no "+" or spaces
  email: "sinan99faizal@gmail.com",     // your email address
};

/* ---------- 2. SERVICES (cards + modal content) ---------- */
const ICONS = {
  poster: '<rect x="5" y="2.5" width="14" height="19" rx="1.5"/><circle cx="12" cy="9" r="3"/><path d="M8.5 15.5h7M10 18.5h4"/>',
  logo: '<path d="M12 2.5l8.5 5v9L12 21.5l-8.5-5v-9z"/><path d="M12 8l4 2.3v4.4L12 17l-4-2.3v-4.4z"/>',
  box: '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9M7.8 5.2l8.4 4.6"/>',
  label: '<path d="M3 12.5V4a1 1 0 0 1 1-1h8.5L21 11.5 12.5 20z"/><circle cx="8" cy="8" r="1.6"/>',
  brochure: '<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z"/><path d="M9 3v16M15 5v16"/>',
  envelope: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M3 6.5l9 6.5 9-6.5"/>',
  card: '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5.5 15.5c.6-1.3 1.5-2 2.5-2s1.9.7 2.5 2M13.5 10h5M13.5 13h3.5"/>',
  menu: '<path d="M6 2.5h12a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1z"/><path d="M9 6.5h6M8.5 10.5h7M8.5 13.5h7M8.5 16.5h4.5"/>',
};

const SERVICES = [
  {
    title: "Poster Design", icon: "poster",
    short: "Eye-catching posters for events, films, sales and social media.",
    desc: "Posters that stop the scroll and fill the hall. From festival and event posters to movie-style creatives and social media campaigns — designed to grab attention in seconds.",
    features: ["Event, festival & movie posters", "Social media post & story sizes", "Print-ready high resolution files", "2 rounds of free revisions"],
    delivery: "1 – 3 days", price: "₹999",
  },
  {
    title: "Logo Design", icon: "logo",
    short: "Unique, timeless logos that make your brand instantly recognisable.",
    desc: "Your logo is the face of your business. I research your brand, sketch ideas and craft a clean, memorable mark that works everywhere — signboards, apps, cups and T-shirts.",
    features: ["3 unique logo concepts", "Colour, black & white versions", "Vector source files (AI, SVG, PDF, PNG)", "Mini brand colour & font guide"],
    delivery: "3 – 5 days", price: "₹2,999",
  },
  {
    title: "Box Packaging", icon: "box",
    short: "Premium packaging that makes products stand out on the shelf.",
    desc: "Packaging is your silent salesperson. I design boxes that look premium, tell your product's story and are technically ready for the printer — dielines included.",
    features: ["Custom dieline / box structure", "3D mockup preview", "Food, cosmetic & product boxes", "Printer-ready CMYK files"],
    delivery: "4 – 7 days", price: "₹4,999",
  },
  {
    title: "Labeling", icon: "label",
    short: "Product labels and stickers for bottles, jars, pouches and more.",
    desc: "Beautiful, legal-friendly labels for spices, oils, pickles, cosmetics and beverages. Clear information, strong branding and sizes that fit your container perfectly.",
    features: ["Bottle, jar & pouch labels", "Nutrition / ingredient layout", "FSSAI & barcode placement", "Multiple flavour variants"],
    delivery: "2 – 4 days", price: "₹1,499",
  },
  {
    title: "Brochure", icon: "brochure",
    short: "Bi-fold & tri-fold brochures that explain your business beautifully.",
    desc: "Turn information into a story people actually read. Clean layouts, strong headlines and great imagery for schools, hospitals, real estate, resorts and companies.",
    features: ["Bi-fold, tri-fold & catalogue", "Copy layout & image editing", "Print and digital (PDF) versions", "Matching flyer on request"],
    delivery: "3 – 5 days", price: "₹2,499",
  },
  {
    title: "Envelope", icon: "envelope",
    short: "Branded envelopes that make every letter feel professional.",
    desc: "Custom envelopes that match your brand identity — perfect for offices, invitations, wedding cards and corporate communication.",
    features: ["DL, A4 & custom sizes", "Matches your letterhead", "Front & back design", "Print-ready files"],
    delivery: "1 – 2 days", price: "₹799",
  },
  {
    title: "Visiting Card", icon: "card",
    short: "Stylish business cards that leave a lasting first impression.",
    desc: "A small card with a big job. Modern, premium visiting card designs with smart layouts, QR codes and finishes like spot UV and foil in mind.",
    features: ["Front & back design", "QR code / social links", "Premium finish suggestions", "2 layout options"],
    delivery: "1 – 2 days", price: "₹599",
  },
  {
    title: "Menu Card", icon: "menu",
    short: "Delicious menu cards for restaurants, cafés and hotels.",
    desc: "Menus that make people hungry. Easy-to-read, beautifully arranged menu cards for restaurants, cafés, juice shops and hotels — in print and QR-digital formats.",
    features: ["Single, fold & booklet menus", "Food photo editing", "QR / digital menu version", "English & Malayalam layouts"],
    delivery: "2 – 4 days", price: "₹1,999",
  },
];

/* ---------- 3. WORKS (put your images in assets/images) ---------- */
const WORKS = [
  { title: "Onam Fiesta", cat: "Poster Design", year: "2025", img: "assets/images/work-1.jpg", seed: "onam-poster", desc: "A vibrant festival poster series for an Onam celebration event — bold typography, Kerala colours and a strong visual hierarchy." },
  { title: "Kaya Coffee", cat: "Logo Design", year: "2025", img: "assets/images/work-2.jpg", seed: "kaya-logo", wide: true, desc: "Brand mark and identity for a specialty café in Kochi, inspired by Kerala's coffee estates." },
  { title: "Spice Route", cat: "Box Packaging", year: "2024", img: "assets/images/work-3.jpg", seed: "spice-box", desc: "Premium gift box packaging for a range of Kerala spices — rich patterns and gold detailing." },
  { title: "Coco Pure Oil", cat: "Labeling", year: "2024", img: "assets/images/work-4.jpg", seed: "coco-label", desc: "Clean, trustworthy bottle labels for a cold-pressed coconut oil brand." },
  { title: "Backwater Resort", cat: "Brochure", year: "2024", img: "assets/images/work-5.jpg", seed: "resort-brochure", wide: true, desc: "Tri-fold brochure for a backwater resort in Alappuzha, designed to feel calm and luxurious." },
  { title: "Nova Builders", cat: "Envelope & Stationery", year: "2023", img: "assets/images/work-6.jpg", seed: "nova-envelope", desc: "Corporate stationery — envelopes, letterheads and folders for a construction company." },
  { title: "Arjun Architects", cat: "Visiting Card", year: "2023", img: "assets/images/work-7.jpg", seed: "arjun-card", desc: "Minimal premium visiting cards with spot-UV detailing for an architecture studio." },
  { title: "Malabar Kitchen", cat: "Menu Card", year: "2023", img: "assets/images/work-8.jpg", seed: "malabar-menu", wide: true, desc: "Menu card for a Malabar cuisine restaurant — warm tones, easy reading and appetising layout." },
];

/* =========================================================
   Helpers
   ========================================================= */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const lerp = (a, b, t) => a + (b - a) * t;
const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const svg = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
const pad2 = (n) => String(n).padStart(2, "0");

/* If an image is missing from assets/images, use a placeholder instead */
function useFallbacks(root = document) {
  $$("img[data-fallback]", root).forEach((img) => {
    const swap = () => {
      if (img.dataset.swapped) return;
      img.dataset.swapped = "1";
      img.src = img.dataset.fallback;
    };
    img.addEventListener("error", swap);
    if (img.complete && img.naturalWidth === 0) swap();
  });
}

/* =========================================================
   Build services, works & form chips from data
   ========================================================= */
const servicesGrid = $(".services__grid");
servicesGrid.innerHTML = SERVICES.map((s, i) => `
  <div class="s-item" data-reveal="flip" style="--d:${(i % 4) * 0.08}s">
    <button class="s-card" data-service="${i}" aria-label="Open ${s.title} details">
      <div class="s-card__top">
        <span class="s-card__icon">${svg(s.icon)}</span>
        <span class="s-card__num">${pad2(i + 1)}</span>
      </div>
      <h3>${s.title}</h3>
      <p>${s.short}</p>
      <span class="s-card__more">View details <i>→</i></span>
    </button>
  </div>`).join("");

const track = $(".works__track");
track.insertAdjacentHTML("beforeend", WORKS.map((w, i) => `
  <article class="work ${w.wide ? "work--wide" : ""}" data-work="${i}" data-cursor="view" tabindex="0">
    <div class="work__media">
      <img src="${w.img}" alt="${w.title} — ${w.cat} by Sinan"
           data-fallback="https://picsum.photos/seed/${w.seed}/${w.wide ? "1200/900" : "900/1200"}" />
      <span class="work__tag">${w.cat}</span>
      <span class="work__no">${pad2(i + 1)}</span>
    </div>
    <div class="work__info"><h3>${w.title}</h3><span>${w.year}</span></div>
  </article>`).join(""));
$(".works__total").textContent = pad2(WORKS.length);

$("#serviceChoices").innerHTML = SERVICES.map((s) =>
  `<label class="choice"><input type="checkbox" name="services" value="${s.title}" /><span>${s.title}</span></label>`
).join("");

$$(".js-wa").forEach((a) => (a.href = `https://wa.me/${CONFIG.whatsapp}`));
$$(".js-email").forEach((a) => { a.href = `mailto:${CONFIG.email}`; a.textContent = CONFIG.email; });
$(".year").textContent = new Date().getFullYear();
useFallbacks();

/* =========================================================
   Text splitting (word reveal + scroll fill)
   ========================================================= */
function splitWords(el, cls = "w") {
  let i = 0;
  const words = [];
  const walk = (node, hl = false) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const outer = document.createElement("span");
          if (cls === "w") {
            outer.className = "w";
            const inner = document.createElement("span");
            inner.className = "w__i";
            inner.style.setProperty("--i", i++);
            inner.textContent = part;
            outer.appendChild(inner);
          } else {
            outer.className = "fw" + (hl ? " hl" : "");
            outer.textContent = part;
          }
          words.push(outer);
          frag.appendChild(outer);
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === 1 && child.tagName !== "BR") {
        walk(child, hl || child.classList.contains("hl"));
      }
    });
  };
  walk(el);
  return words;
}
$$("[data-split]").forEach((el) => splitWords(el, "w"));
const fillEl = $("[data-fill]");
const fillWords = fillEl ? splitWords(fillEl, "fw") : [];

/* =========================================================
   Preloader
   ========================================================= */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

(function preloader() {
  const pre = $(".preloader");
  const count = $(".preloader__count");
  const bar = $(".preloader__bar span");
  const DURATION = reduceMotion ? 200 : 2000;
  let start = null;

  function tick(t) {
    if (!start) start = t;
    const p = Math.min((t - start) / DURATION, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const v = Math.round(eased * 100);
    count.textContent = v;
    bar.style.width = v + "%";
    if (p < 1) requestAnimationFrame(tick);
    else finish();
  }
  function finish() {
    pre.classList.add("done");
    document.body.classList.remove("loading");
    document.body.classList.add("loaded");
    setTimeout(() => document.body.classList.add("ready"), 2200);
    setTimeout(() => pre.remove(), 1300);
    layoutWorks();
  }
  requestAnimationFrame(tick);
})();

/* =========================================================
   Scroll reveal (IntersectionObserver)
   ========================================================= */
function countUp(el) {
  const end = +el.dataset.count;
  const dur = 1800;
  let s = null;
  const step = (t) => {
    if (!s) s = t;
    const p = Math.min((t - s) / dur, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in-view");
    $$("[data-count]", e.target).forEach(countUp);
    revealIO.unobserve(e.target);
  });
}, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

// stagger children and footer blocks (adds animation hooks only, no content changes)
$$(".tools .tool, .stats .stat").forEach((el) => el.style.setProperty("--k", [...el.parentNode.children].indexOf(el)));
$$(".footer__brand, .footer__col").forEach((el, i) => { el.setAttribute("data-reveal", ""); el.style.setProperty("--d", i * 0.1 + "s"); });

$$("[data-reveal], [data-split], .img-reveal, .fill-on-view").forEach((el) => revealIO.observe(el));

/* =========================================================
   Navbar: hide on scroll down, active link, mobile menu
   ========================================================= */
const nav = $(".nav");
const burger = $(".burger");
const mmenu = $(".mmenu");

function toggleMenu(force) {
  const open = force ?? !mmenu.classList.contains("open");
  mmenu.classList.toggle("open", open);
  burger.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => toggleMenu());
$$(".mmenu a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

const navLinks = $$(".nav__link");
const sectionIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach((s) => sectionIO.observe(s));

$(".to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* =========================================================
   Custom cursor
   ========================================================= */
const cursor = $(".cursor");
const follower = $(".cursor-f");
const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
const dot = { ...mouse };
const ring = { ...mouse };

if (!isTouch) {
  window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  document.addEventListener("mouseover", (e) => {
    const view = e.target.closest("[data-cursor='view']");
    const hover = e.target.closest("a, button, input, textarea, label, .tool");
    follower.classList.toggle("view", !!view);
    follower.classList.toggle("hover", !view && !!hover);
    cursor.classList.toggle("hide", !!view);
  });
  document.addEventListener("mouseleave", () => { cursor.style.opacity = 0; follower.style.opacity = 0; });
  document.addEventListener("mouseenter", () => { cursor.style.opacity = 1; follower.style.opacity = 1; });
}

/* =========================================================
   Magnetic buttons + 3D tilt cards
   ========================================================= */
if (!isTouch) {
  $$(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  });

  $$(".s-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", x * 100 + "%");
      card.style.setProperty("--my", y * 100 + "%");
      card.style.transform = `rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) translateZ(10px)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}

/* =========================================================
   Horizontal works section
   ========================================================= */
const worksSec = $(".works");
const worksBar = $(".works__progress span");
const worksCurrent = $(".works__current");
let worksDist = 0, worksX = 0, lastWorkIdx = -1;

function layoutWorks() {
  if (innerWidth <= 900) {
    worksSec.style.height = "";
    track.style.transform = "";
    worksDist = 0;
    return;
  }
  worksDist = Math.max(0, track.scrollWidth - innerWidth);
  worksSec.style.height = worksDist + innerHeight + "px";
}

/* =========================================================
   Parallax elements
   ========================================================= */
const parallaxEls = $$("[data-speed]").map((el) => ({ el, speed: +el.dataset.speed, y: 0 }));
const heroVisual = $(".hero__visual");
const heroMouse = { x: 0, y: 0, tx: 0, ty: 0 };
$(".hero").addEventListener("mousemove", (e) => {
  heroMouse.tx = e.clientX / innerWidth - 0.5;
  heroMouse.ty = e.clientY / innerHeight - 0.5;
});

/* =========================================================
   Main animation loop
   ========================================================= */
const progress = $(".progress");
let lastY = scrollY, vel = 0, lastFill = -1, worksSkew = 0;
const heroSec = $(".hero");
const scaleSecs = $$("main > .section");
const driftTitles = $$(".section h2.title");
const workImgs = $$(".work__media img");

function loop() {
  const y = scrollY;
  const delta = y - lastY;
  lastY = y;
  vel = lerp(vel, delta, 0.1);

  // page progress bar
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

  // navbar
  nav.classList.toggle("scrolled", y > 40);
  if (!mmenu.classList.contains("open")) {
    if (delta > 2 && y > 300) nav.classList.add("hide");
    else if (delta < -2 || y < 300) nav.classList.remove("hide");
  }

  // cursor
  if (!isTouch) {
    dot.x = lerp(dot.x, mouse.x, 0.5); dot.y = lerp(dot.y, mouse.y, 0.5);
    ring.x = lerp(ring.x, mouse.x, 0.15); ring.y = lerp(ring.y, mouse.y, 0.15);
    cursor.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`;
    follower.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
  }

  // hero mouse parallax
  heroMouse.x = lerp(heroMouse.x, heroMouse.tx, 0.06);
  heroMouse.y = lerp(heroMouse.y, heroMouse.ty, 0.06);
  heroVisual.style.setProperty("--mx", heroMouse.x.toFixed(3));
  heroVisual.style.setProperty("--my", heroMouse.y.toFixed(3));

  // scroll parallax
  parallaxEls.forEach((p) => {
    const r = p.el.getBoundingClientRect();
    const center = r.top - p.y + r.height / 2 - innerHeight / 2;
    p.y = center * p.speed;
    p.el.style.transform = `translate3d(0, ${p.y}px, 0)`;
  });

  // extra scroll-linked effects
  if (!reduceMotion) {
    heroSec.style.setProperty("--hp", clamp(y / (innerHeight * 0.9), 0, 1).toFixed(3));
    scaleSecs.forEach((s) => {
      const r = s.getBoundingClientRect();
      s.style.setProperty("--sp", clamp((innerHeight - r.top) / (innerHeight * 0.7), 0, 1).toFixed(3));
    });
    driftTitles.forEach((t) => {
      const r = t.getBoundingClientRect();
      if (r.bottom < -100 || r.top > innerHeight + 100) return;
      t.style.setProperty("--tp", clamp((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1, 1).toFixed(3));
    });
  }

  // about statement fill
  if (fillEl) {
    const r = fillEl.getBoundingClientRect();
    const p = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3), 0, 1);
    const n = Math.round(p * fillWords.length);
    if (n !== lastFill) {
      fillWords.forEach((w, i) => w.classList.toggle("on", i < n));
      lastFill = n;
    }
  }

  // horizontal works
  if (worksDist > 0) {
    const r = worksSec.getBoundingClientRect();
    const p = clamp(-r.top / (r.height - innerHeight), 0, 1);
    const prevX = worksX;
    worksX = lerp(worksX, -p * worksDist, 0.09);
    worksSkew = reduceMotion ? 0 : lerp(worksSkew, clamp((worksX - prevX) * 0.12, -7, 7), 0.15);
    track.style.transform = `translate3d(${worksX.toFixed(2)}px,0,0) skewX(${worksSkew.toFixed(2)}deg)`;
    if (!reduceMotion) workImgs.forEach((img) => {
      const r = img.parentNode.getBoundingClientRect();
      if (r.right < 0 || r.left > innerWidth) return;
      img.style.setProperty("--px", (clamp((r.left + r.width / 2 - innerWidth / 2) / innerWidth, -1, 1) * -14).toFixed(1) + "px");
    });
    worksBar.style.transform = `scaleX(${(-worksX / worksDist).toFixed(4)})`;
    const idx = Math.min(WORKS.length, Math.max(1, Math.ceil((-worksX / worksDist) * WORKS.length)));
    if (idx !== lastWorkIdx) { worksCurrent.textContent = pad2(idx); lastWorkIdx = idx; }
  }

  requestAnimationFrame(loop);
}

/* =========================================================
   Modals: service details & work lightbox
   ========================================================= */
const serviceModal = $("#serviceModal");
const lightbox = $("#lightbox");
let currentService = 0;

function openModal(m) {
  m.classList.add("open");
  document.body.style.overflow = "hidden";
  setTimeout(() => $(".modal__close", m).focus({ preventScroll: true }), 300);
}
function closeModal(m) {
  m.classList.remove("open");
  document.body.style.overflow = "";
}

function openService(i) {
  const s = SERVICES[i];
  currentService = i;
  $(".modal__icon", serviceModal).innerHTML = svg(s.icon);
  $(".modal__num", serviceModal).textContent = pad2(i + 1);
  $(".modal__title", serviceModal).textContent = s.title;
  $(".modal__desc", serviceModal).textContent = s.desc;
  $(".modal__features", serviceModal).innerHTML = s.features.map((f) => `<li>${f}</li>`).join("");
  $(".modal__delivery", serviceModal).textContent = s.delivery;
  $(".modal__price", serviceModal).textContent = s.price;
  openModal(serviceModal);
}

function openWork(i) {
  const w = WORKS[i];
  const src = $(`[data-work="${i}"] img`).currentSrc || $(`[data-work="${i}"] img`).src;
  const img = $(".lightbox__img", lightbox);
  img.src = src;
  img.alt = w.title;
  $(".lightbox__cat", lightbox).textContent = `${w.cat} — ${w.year}`;
  $(".lightbox__title", lightbox).textContent = w.title;
  $(".lightbox__desc", lightbox).textContent = w.desc;
  openModal(lightbox);
}

servicesGrid.addEventListener("click", (e) => {
  const card = e.target.closest("[data-service]");
  if (card) openService(+card.dataset.service);
});
track.addEventListener("click", (e) => {
  const w = e.target.closest("[data-work]");
  if (w) openWork(+w.dataset.work);
});
track.addEventListener("keydown", (e) => {
  const w = e.target.closest("[data-work]");
  if (w && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openWork(+w.dataset.work); }
});

$$(".modal").forEach((m) =>
  m.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(m); })
);
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  $$(".modal.open").forEach(closeModal);
  if (mmenu.classList.contains("open")) toggleMenu(false);
});

/* =========================================================
   Forms → WhatsApp / Email
   ========================================================= */
const toastEl = $(".toast");
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => toastEl.classList.remove("show"), 3200);
}

function validate(form) {
  let ok = true;
  $$("[required]", form).forEach((input) => {
    const bad = !input.value.trim();
    input.closest(".field").classList.toggle("error", bad);
    if (bad) ok = false;
  });
  if (!ok) toast("Please fill in the required fields ✍️");
  return ok;
}

function sendWhatsApp(text) {
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile) {                       // phones: open the WhatsApp app directly
    window.location.href = url;
    return;
  }
  const win = window.open(url, "_blank"); // computers: new tab (WhatsApp Web / Desktop)
  if (win) win.opener = null;
  else window.location.href = url;      // pop-up blocked → open in this tab instead
}

$("#modalForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  if (!validate(f)) return;
  const text =
`Hi Sinan! 👋
I'm interested in *${SERVICES[currentService].title}*.

Name: ${f.name.value}
Phone: ${f.phone.value}
Details: ${f.message.value || "-"}`;
  sendWhatsApp(text);
  toast("WhatsApp is opening — tap Send to deliver your enquiry ✅");
  f.reset();
  closeModal(serviceModal);
});

$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  if (!validate(f)) return;
  const services = $$("input[name='services']:checked", f).map((c) => c.value).join(", ") || "Not specified";
  const budget = (f.querySelector("input[name='budget']:checked") || {}).value || "Not specified";
  const body =
`Hi Sinan! 👋 New enquiry from your website

Name: ${f.name.value}
Phone / Email: ${f.contact.value}
Services: ${services}
Budget: ${budget}

${f.message.value}`;

  sendWhatsApp(body);
  toast("WhatsApp is opening — tap Send to deliver your message ✅");
  f.reset();
});

$$(".field input, .field textarea").forEach((i) =>
  i.addEventListener("input", () => i.closest(".field").classList.remove("error"))
);

/* =========================================================
   Init
   ========================================================= */
function onResize() {
  layoutWorks();
}
window.addEventListener("resize", onResize);
window.addEventListener("load", onResize);
if (document.fonts) document.fonts.ready.then(onResize);
onResize();
requestAnimationFrame(loop);
