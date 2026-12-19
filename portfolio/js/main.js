/* Karylle DC Buendia | portfolio v3
   Rendering logic only. Content lives in data.js.

   Structure: every feature is one init function that touches only its own DOM,
   and all of them are called at the bottom. Nothing runs at the top level, so
   one failing feature can no longer break the ones after it. */

import { STAGES, SKILLS, PHOTOS, FEATURED_PHOTO_IDS, CERTS } from "./data.js";

/* ---------- Helpers ---------- */
const EMAIL = "kawiltg02@gmail.com";
const IMAGES = "assets/images/";
const PLACEHOLDER = `${IMAGES}placeholder.svg`;

const byId = (id) => document.getElementById(id);

/** Create an element with an optional class and text (textContent, so no HTML injection). */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const isPlaceholder = (img) => img.src.endsWith(PLACEHOLDER);

/**
 * Swap in the placeholder if an image is missing. Works for images that already
 * failed before this ran (hero) and for images whose src changes later (viewers).
 * The placeholder check prevents an endless error loop if it is missing too.
 */
function withFallback(img) {
  const useFallback = () => {
    if (!isPlaceholder(img)) img.src = PLACEHOLDER;
  };
  img.addEventListener("error", useFallback);
  if (img.getAttribute("src") && img.complete && !img.naturalWidth)
    useFallback();
  return img;
}

function createImage(src, alt) {
  const img = new Image();
  img.alt = alt;
  img.loading = "lazy";
  img.src = src;
  return withFallback(img);
}

/** A dialog with one <img> and one <p> caption; click anywhere to close. Returns an open(src, alt, caption) function. */
function createViewer(dialogId) {
  const dialog = byId(dialogId);
  const img = withFallback(dialog.querySelector("img"));
  const caption = dialog.querySelector("p");
  dialog.addEventListener("click", () => dialog.close());
  return (src, alt, text) => {
    img.src = src;
    img.alt = alt;
    caption.textContent = text;
    dialog.showModal();
  };
}

/* ---------- Scroll reveal ---------- */
// Runs first on purpose: style.css hides .reveal elements once the "js" class is set,
// so they must always get revealed even if a later feature throws.
function initReveal() {
  document.documentElement.classList.add("js");
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }),
    { threshold: 0.15 },
  );
  items.forEach((item) => observer.observe(item));
}

/* ---------- Hero image ---------- */
function initHeroImage() {
  const hero = document.querySelector(".arch img");
  if (hero) withFallback(hero);
}

/* ---------- Rollout stages (accessible tabs) ---------- */
function initStages() {
  const tabList = byId("stage-tabs");
  const panel = byId("stage-panel");

  const tabs = STAGES.map((stage, index) => {
    const tab = el("button", "step");
    tab.type = "button";
    tab.id = `stage-tab-${index}`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panel.id);
    tab.append(el("span", "mono", stage.num), el("b", null, stage.title));
    tab.addEventListener("click", () => select(index));
    tab.addEventListener("keydown", (event) => {
      const last = tabs.length - 1;
      const next = {
        ArrowRight: index === last ? 0 : index + 1,
        ArrowLeft: index === 0 ? last : index - 1,
        Home: 0,
        End: last,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(next, true);
    });
    return tab;
  });

  function select(index, moveFocus = false) {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1; // roving tabindex: arrow keys move between tabs
    });
    panel.setAttribute("aria-labelledby", tabs[index].id);

    const stage = STAGES[index];
    const intro = el("div");
    intro.append(
      el("p", "mono", `Stage ${stage.num}`),
      el("h3", null, stage.heading),
    );
    const list = el("ul");
    list.append(...stage.points.map((point) => el("li", null, point)));
    panel.replaceChildren(intro, list);

    if (moveFocus) tabs[index].focus();
  }

  tabList.append(...tabs);
  select(0);
}

/* ---------- Skills ---------- */
function createSkillTile(skill) {
  const logo = new Image();
  logo.className = "skill__logo";
  logo.alt = "";
  logo.loading = "lazy";
  // If the logo can't load (CDN down, blocked), show a 2-letter badge instead.
  logo.addEventListener(
    "error",
    () => {
      const initials = (skill.name.match(/[A-Za-z0-9]+/g) || [])
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      logo.replaceWith(el("span", "skill__badge", initials));
    },
    { once: true },
  );
  logo.src = skill.logo;

  const text = el("span", "skill__text", skill.name);
  if (skill.note) text.append(el("small", null, skill.note));

  const tile = el("li");
  tile.append(logo, text);
  return tile;
}

function initSkills() {
  byId("skill-list").replaceChildren(...SKILLS.map(createSkillTile));
}

/* ---------- Field notes (featured mosaic, filterable gallery, lightbox) ---------- */
const photoSrc = (photo) => `${IMAGES}library/photo-${photo.id}.jpg`;

function initPhotos() {
  const openPhoto = createViewer("photo-viewer");

  function createPhotoButton(photo, showCaption = false) {
    const button = el("button");
    button.type = "button";
    button.append(createImage(photoSrc(photo), photo.caption));
    if (showCaption) button.append(el("span", null, photo.caption));
    else button.title = photo.caption;
    button.addEventListener("click", () =>
      openPhoto(photoSrc(photo), photo.caption, photo.caption),
    );
    return button;
  }

  // Featured mosaic. Unknown ids are skipped instead of crashing the whole script.
  const photoById = new Map(PHOTOS.map((photo) => [photo.id, photo]));
  const featured = FEATURED_PHOTO_IDS.map((id) => photoById.get(id)).filter(
    Boolean,
  );
  byId("featured-photos").append(
    ...featured.map((photo) => createPhotoButton(photo, true)),
  );

  // Full gallery. Buttons are built once and reused when the filter changes.
  const gallery = byId("gallery");
  const grid = byId("gallery-grid");
  const items = PHOTOS.map((photo) => ({
    photo,
    button: createPhotoButton(photo),
  }));
  const categories = ["All", ...new Set(PHOTOS.map((photo) => photo.cat))];

  const chips = categories.map((category) => {
    const chip = el("button", "chip", category);
    chip.type = "button";
    chip.addEventListener("click", () => showCategory(category));
    return chip;
  });
  byId("gallery-chips").append(...chips);

  function showCategory(category) {
    chips.forEach((chip, i) =>
      chip.setAttribute("aria-pressed", String(categories[i] === category)),
    );
    grid.replaceChildren(
      ...items
        .filter(({ photo }) => category === "All" || photo.cat === category)
        .map(({ button }) => button),
    );
  }

  const seeAll = byId("see-all-photos");
  seeAll.textContent = `See all ${PHOTOS.length} photos`;
  seeAll.addEventListener("click", () => {
    showCategory("All");
    gallery.showModal();
  });
  byId("gallery-close").addEventListener("click", () => gallery.close());
}

/* ---------- Certifications carousel ---------- */
function initCerts() {
  const openCert = createViewer("cert-viewer");
  const track = byId("cert-track");

  track.append(
    ...CERTS.map((cert) => {
      const src = `${IMAGES}certificates/${cert.file}`;
      const alt = `Certificate: ${cert.title}`;

      const label = el("span", null, cert.title);
      label.append(el("small", null, `${cert.issuer} · ${cert.date}`));

      const button = el("button", "cert");
      button.type = "button";
      button.append(createImage(src, alt), label);
      button.addEventListener("click", () =>
        openCert(src, alt, `${cert.title} (${cert.issuer}, ${cert.date})`),
      );

      const item = el("li");
      item.append(button);
      return item;
    }),
  );

  // Programmatic smooth scrolling ignores the CSS reduced-motion rule, so check it here.
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scrollCerts = (direction) =>
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  byId("cert-prev").addEventListener("click", () => scrollCerts(-1));
  byId("cert-next").addEventListener("click", () => scrollCerts(1));
}

/* ---------- Email menu (Gmail / mail app / copy) ---------- */
function initMailMenu() {
  const button = byId("mail-btn");
  const menu = byId("mail-menu");
  const copyButton = byId("mail-copy");

  const setOpen = (open) => {
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  };

  button.addEventListener("click", () => setOpen(menu.hidden));
  // Close when clicking outside, choosing a link, or pressing Escape (focus goes back to the button).
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".mail")) setOpen(false);
  });
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || menu.hidden) return;
    setOpen(false);
    button.focus();
  });

  let resetTimer;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyButton.textContent = "Copied!";
    } catch {
      copyButton.textContent = EMAIL; // clipboard blocked: show the address instead
    }
    clearTimeout(resetTimer); // repeated clicks restart the timer instead of stacking
    resetTimer = setTimeout(
      () => (copyButton.textContent = "Copy address"),
      1800,
    );
  });
}

/* ---------- Start ---------- */
initReveal();
initHeroImage();
initStages();
initSkills();
initPhotos();
initCerts();
initMailMenu();
