// Tab switching: Home / Experience / Library
const tabsNav = document.querySelector(".tabs");
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

function showTab(name) {
  if (!document.getElementById("panel-" + name)) name = "home";
  tabs.forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.dataset.tab === name));
  });
  panels.forEach((panel) => {
    panel.hidden = panel.id !== "panel-" + name;
  });
  tabsNav.dataset.active = name;
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    showTab(tab.dataset.tab);
    history.replaceState(null, "", "#" + tab.dataset.tab);
  });
});

showTab(location.hash.replace("#", "") || "home");

// Experience folders: open a popup with the folder's bullet list
const dialog = document.getElementById("folder-dialog");
const dialogTitle = document.getElementById("folder-dialog-title");
const dialogList = document.getElementById("folder-dialog-list");

document.querySelectorAll(".folder__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    dialogTitle.textContent = btn.querySelector("h3").textContent;
    dialogList.innerHTML =
      btn.parentElement.querySelector(".folder__detail").innerHTML;
    dialog.showModal();
  });
});
dialog
  .querySelector(".folder-dialog__close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});

// Library: edit captions and categories here. Photos live in assets/images/library/
const PHOTOS = [
  {
    file: "photo-01.jpg",
    cat: "Meetings",
    caption: "Project meeting with the NKTI team",
  },
  {
    file: "photo-02.jpg",
    cat: "Meetings",
    caption: "Coordination meeting with the system team",
  },
  {
    file: "photo-03.jpg",
    cat: "Trainings",
    caption: "Hands-on training at the workstation",
  },
  {
    file: "photo-04.jpg",
    cat: "Data Center",
    caption:
      "Placing storage in National Kidney Transplant Institute Data Center",
  },
  {
    file: "photo-05.jpg",
    cat: "Data Center",
    caption: "Working inside the data center rack",
  },
  {
    file: "photo-06.jpg",
    cat: "Data Center",
    caption: "Checking cabling and connections in the data center",
  },
  {
    file: "photo-07.jpg",
    cat: "Data Center",
    caption: "Storage installation in the data center",
  },
  {
    file: "photo-08.jpg",
    cat: "Trainings",
    caption: "Setting up for a system presentation",
  },
  {
    file: "photo-09.jpg",
    cat: "Trainings",
    caption: "Hospital system demonstration for end users",
  },
  {
    file: "photo-10.jpg",
    cat: "Trainings",
    caption: "Presenting the system to clinical staff",
  },
  {
    file: "photo-11.jpg",
    cat: "On-site",
    caption: "Checking the hospital system modules",
  },
  { file: "photo-12.jpg", cat: "Trainings", caption: "Orientation session" },
  {
    file: "photo-13.jpg",
    cat: "Trainings",
    caption: "Orientation and training session",
  },
  {
    file: "photo-14.jpg",
    cat: "Meetings",
    caption: "Department coordination meeting",
  },
  {
    file: "photo-15.jpg",
    cat: "Meetings",
    caption: "Department coordination meeting",
  },
  {
    file: "photo-16.jpg",
    cat: "On-site",
    caption: "On-site support at the laboratory counter",
  },
  {
    file: "photo-17.jpg",
    cat: "On-site",
    caption: "On-site support with laboratory staff",
  },
  {
    file: "photo-18.jpg",
    cat: "On-site",
    caption: "Going through the system with laboratory staff",
  },
  {
    file: "photo-19.jpg",
    cat: "On-site",
    caption: "Going through the system with laboratory staff",
  },
  { file: "photo-20.jpg", cat: "Meetings", caption: "Project meeting" },
  {
    file: "photo-21.jpg",
    cat: "On-site",
    caption: "Showing nursing staff the system at the ward station",
  },
  {
    file: "photo-22.jpg",
    cat: "On-site",
    caption: "Setting up the barcode label printer for the laboratory",
  },
  {
    file: "photo-23.jpg",
    cat: "On-site",
    caption: "Label printer and system walkthrough with laboratory staff",
  },
  {
    file: "photo-24.jpg",
    cat: "On-site",
    caption: "Training nursing staff on the ward computers",
  },
  {
    file: "photo-25.jpg",
    cat: "On-site",
    caption: "Walking the ward team through the system",
  },
  {
    file: "photo-26.jpg",
    cat: "On-site",
    caption: "Explaining the system screen to a nurse",
  },
  {
    file: "photo-27.jpg",
    cat: "On-site",
    caption: "Hands-on help at the nurses’ station",
  },
  {
    file: "photo-28.jpg",
    cat: "On-site",
    caption: "Answering questions from ward staff",
  },
  {
    file: "photo-29.jpg",
    cat: "On-site",
    caption: "Pointing out system features to ward staff",
  },
  {
    file: "photo-30.jpg",
    cat: "On-site",
    caption: "One-on-one support at the nurses’ station",
  },
  {
    file: "photo-31.jpg",
    cat: "On-site",
    caption: "On-site support at the ward",
  },
  {
    file: "photo-32.jpg",
    cat: "On-site",
    caption: "Going over the system with ward staff",
  },
  {
    file: "photo-33.jpg",
    cat: "On-site",
    caption: "Following up with ward staff",
  },
  {
    file: "photo-34.jpg",
    cat: "Interns",
    caption: "Intern batch with their certificates of completion",
  },
  {
    file: "photo-35.jpg",
    cat: "Trainings",
    caption: "Training session in the training room",
  },
  {
    file: "photo-36.jpg",
    cat: "Trainings",
    caption: "Fiber optic splicing demonstration",
  },
  {
    file: "photo-37.jpg",
    cat: "Trainings",
    caption: "Hospital system training for new users",
  },
  { file: "photo-38.jpg", cat: "On-site", caption: "With the laboratory team" },
  {
    file: "photo-39.jpg",
    cat: "On-site",
    caption: "System demo with ward staff",
  },
  {
    file: "photo-40.jpg",
    cat: "On-site",
    caption: "Group walkthrough of the system with ward staff",
  },
  {
    file: "photo-41.jpg",
    cat: "On-site",
    caption: "Supporting nursing staff at the ward station",
  },
  {
    file: "photo-42.jpg",
    cat: "On-site",
    caption: "Walking ward staff through the system",
  },
  {
    file: "photo-43.jpg",
    cat: "Meetings",
    caption: "Presentation to hospital department staff",
  },
  {
    file: "photo-44.jpg",
    cat: "Data Center",
    caption: "Checking a network rack",
  },
];
const PHOTO_DIR = "assets/images/library/";
const FALLBACK = "assets/images/placeholder.svg";

const libTrack = document.getElementById("lib-track");
const libCaption = document.getElementById("lib-caption");
const libFilters = document.getElementById("lib-filters");
const lightbox = document.getElementById("lightbox");
let shown = PHOTOS;
let current = 0;

function renderTrack() {
  libTrack.innerHTML = "";
  shown.forEach((p, i) => {
    const img = document.createElement("img");
    img.className = "lib__img";
    img.src = PHOTO_DIR + p.file;
    img.alt = p.caption;
    img.loading = "lazy";
    img.onerror = () => {
      img.onerror = null;
      img.src = FALLBACK;
    };
    img.addEventListener("click", () =>
      i === current ? openLightbox() : goTo(i),
    );
    libTrack.appendChild(img);
  });
  position();
}

function position() {
  [...libTrack.children].forEach((img, i) => {
    const o = i - current;
    img.style.setProperty("--o", o);
    img.style.setProperty("--a", Math.min(Math.abs(o), 2));
    img.style.zIndex = 10 - Math.abs(o);
    img.dataset.hidden = String(Math.abs(o) > 2);
  });
  libCaption.textContent = shown[current] ? shown[current].caption : "";
}

function goTo(i) {
  current = (i + shown.length) % shown.length;
  position();
}

function openLightbox() {
  const p = shown[current];
  const big = document.getElementById("lightbox-img");
  big.src = PHOTO_DIR + p.file;
  big.alt = p.caption;
  document.getElementById("lightbox-caption").textContent = p.caption;
  lightbox.showModal();
}

function setFilter(cat) {
  shown = cat === "All" ? PHOTOS : PHOTOS.filter((p) => p.cat === cat);
  current = 0;
  libFilters
    .querySelectorAll(".chip")
    .forEach((c) =>
      c.setAttribute("aria-pressed", String(c.dataset.cat === cat)),
    );
  renderTrack();
}

["All", ...new Set(PHOTOS.map((p) => p.cat))].forEach((cat) => {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip";
  chip.dataset.cat = cat;
  chip.textContent = cat;
  chip.addEventListener("click", () => setFilter(cat));
  libFilters.appendChild(chip);
});

document
  .getElementById("lib-prev")
  .addEventListener("click", () => goTo(current - 1));
document
  .getElementById("lib-next")
  .addEventListener("click", () => goTo(current + 1));
document.addEventListener("keydown", (e) => {
  if (document.getElementById("panel-library").hidden || lightbox.open) return;
  if (e.key === "ArrowLeft") goTo(current - 1);
  if (e.key === "ArrowRight") goTo(current + 1);
});
lightbox
  .querySelector(".lightbox__close")
  .addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});

setFilter("All");

// Skills: edit this list. Icons go in assets/images/skills/ (file name = icon below)
const SKILLS = [
  { name: "Cisco Packet Tracer", icon: "packet-tracer.png" },
  { name: "Wireshark", icon: "wireshark.png" },
  { name: "Microsoft 365", icon: "microsoft-365.png" },
  { name: "Postman", icon: "postman.png" },
  { name: "MySQL", icon: "mysql.png" },
  { name: "Asana", icon: "asana.png" },
  { name: "Cisco IOS", icon: "cisco-ios.png" },
  { name: "AnyDesk", icon: "anydesk.png" },
  { name: "SAP S/4HANA", icon: "sap-s4hana.png" },
  { name: "HTML & CSS", icon: "html-css.png" },
];
const skillsList = document.getElementById("skills-list");
SKILLS.forEach((s) => {
  const li = document.createElement("li");
  const img = document.createElement("img");
  img.src = "assets/images/skills/" + s.icon;
  img.alt = "";
  img.onerror = () => {
    img.onerror = null;
    img.src = "assets/images/skills/skill-placeholder.svg";
  };
  li.append(img, document.createTextNode(s.name));
  skillsList.appendChild(li);
});

// Certifications: edit this list. Images go in assets/images/certificates/
const CERTS = [
  {
    file: "cert-01.jpg",
    title: "Networking Basics (Cisco NetAcad and DICT, 2026)",
  },
  {
    file: "cert-02.jpg",
    title:
      "Networking Devices and Initial Configuration (Cisco NetAcad and DICT, 2026)",
  },
  {
    file: "cert-03.jpg",
    title:
      "Network Addressing and Basic Troubleshooting (Cisco NetAcad and DICT, 2026)",
  },
  {
    file: "cert-04.jpg",
    title: "Network Support and Security (Cisco NetAcad and DICT, 2026)",
  },
  {
    file: "cert-05.jpg",
    title:
      "AI Fundamentals: Foundation for Understanding AI (Cisco NetAcad and IBM, 2026)",
  },
  {
    file: "cert-06.jpg",
    title:
      "AI Fundamentals: Language and Vision in AI (Cisco NetAcad and IBM, 2026)",
  },
  {
    file: "cert-07.jpg",
    title: "Digital Safety and Security Awareness (Cisco NetAcad, 2026)",
  },
];
const certsTrack = document.getElementById("certs-track");
const certDialog = document.getElementById("cert-dialog");
CERTS.forEach((c) => {
  const li = document.createElement("li");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "cert-card";
  const img = document.createElement("img");
  img.src = "assets/images/certificates/" + c.file;
  img.alt = "Certificate: " + c.title;
  img.loading = "lazy";
  img.onerror = () => {
    img.onerror = null;
    img.src = "assets/images/placeholder.svg";
  };
  const label = document.createElement("span");
  label.textContent = c.title;
  btn.append(img, label);
  btn.addEventListener("click", () => {
    const big = document.getElementById("cert-dialog-img");
    big.src = img.src;
    big.alt = img.alt;
    document.getElementById("cert-dialog-title").textContent = c.title;
    certDialog.showModal();
  });
  li.appendChild(btn);
  certsTrack.appendChild(li);
});
const certStep = () => certsTrack.clientWidth * 0.8;
document
  .getElementById("certs-prev")
  .addEventListener("click", () =>
    certsTrack.scrollBy({ left: -certStep(), behavior: "smooth" }),
  );
document
  .getElementById("certs-next")
  .addEventListener("click", () =>
    certsTrack.scrollBy({ left: certStep(), behavior: "smooth" }),
  );
certDialog
  .querySelector(".lightbox__close")
  .addEventListener("click", () => certDialog.close());
certDialog.addEventListener("click", (e) => {
  if (e.target === certDialog) certDialog.close();
});
