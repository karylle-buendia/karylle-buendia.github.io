/* Karylle DC Buendia | portfolio v2
   Sections: 1 Helpers | 2 Rollout stages | 3 Skills | 4 Field notes | 5 Certifications | 6 Email menu | 7 Scroll reveal
   To change content, edit the lists STAGES, SKILLS, PHOTOS and CERTS. */

document.documentElement.classList.add("js");

/* ---------- 1. Helpers ---------- */
const EMAIL = "kawiltg02@gmail.com";
const IMAGES = "assets/images/";
const PLACEHOLDER = IMAGES + "placeholder.svg";
const $ = (id) => document.getElementById(id);

/** Create an <img> that falls back to the placeholder if the file is missing. */
function createImage(src, alt) {
  const img = new Image();
  img.src = src;
  img.alt = alt;
  img.loading = "lazy";
  img.onerror = () => {
    img.onerror = null;
    img.src = PLACEHOLDER;
  };
  return img;
}

/* ---------- 2. Rollout stages (case study) ---------- */
const STAGES = [
  {
    num: "01",
    title: "Prepare",
    heading: "Set the system up for each department",
    points: [
      "Configured access, logins, user accounts and department master data",
      "Escalated developer-only changes to SRIT, the system developer",
      "Wrote user guides, system documentation and simulation reports",
    ],
  },
  {
    num: "02",
    title: "Train",
    heading: "Teach the people who will use it",
    points: [
      "Heads and 1-2 staff across 17 laboratory sections",
      "About 5-7 Operating Room staff",
      "2-3 nurses per ward across roughly 13 wards, plus 3-5 other departments",
    ],
  },
  {
    num: "03",
    title: "Support",
    heading: "Stay close once it goes live",
    points: [
      "Set up 2-3 lab barcode printers (HPRT XT100, Zebra): software, label alignment, print clarity",
      "Relayed user feedback to SRIT immediately and reported department status",
      "Traced failed data retrieval with Postman, JSON and MySQL; monitored data migration over AnyDesk",
    ],
  },
  {
    num: "04",
    title: "Sign off",
    heading: "Close the loop with every department",
    points: [
      "Led Terms of Reference (TOR) sign-off for clinical and ancillary departments",
      "Full or conditional sign-off from roughly 75-80% of 60-65 departments",
      "Took part in the validation protocol with each laboratory section",
    ],
  },
];

const stageButtons = $("steps");
const stagePanel = $("panel");

function showStage(index) {
  [...stageButtons.children].forEach((button, i) =>
    button.setAttribute("aria-selected", String(i === index)),
  );
  const stage = STAGES[index];
  stagePanel.innerHTML = `
    <div><p class="mono">Stage ${stage.num}</p><h3>${stage.heading}</h3></div>
    <ul>${stage.points.map((point) => `<li>${point}</li>`).join("")}</ul>`;
}

STAGES.forEach((stage, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "step";
  button.setAttribute("role", "tab");
  button.innerHTML = `<span class="mono">${stage.num}</span><b>${stage.title}</b>`;
  button.addEventListener("click", () => showStage(index));
  stageButtons.append(button);
});
showStage(0);

/* ---------- 3. Skills ---------- */
// Logos come from the Simple Icons CDN (cdn.simpleicons.org/<name>/<hex colour>).
// If a logo can't load, a small letter badge is shown instead.
const simpleIcon = (name, color) =>
  `https://cdn.simpleicons.org/${name}/${color}`;
const svgIcon = (shapes) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FFBD59" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${shapes}</svg>`,
  );
const NETWORK_ICON = svgIcon(
  '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5l-5.5 5.5M12 11.5l5.5 5.5"/>',
);
const REMOTE_ICON = svgIcon(
  '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
);

const SKILLS = [
  { name: "Cisco Packet Tracer", logo: simpleIcon("cisco", "1BA0D7") },
  {
    name: "Wireshark",
    note: "Basics",
    logo: simpleIcon("wireshark", "3E9FD0"),
  },
  { name: "Cisco IOS", logo: simpleIcon("cisco", "1BA0D7") },
  { name: "TCP/IP & VLANs", logo: NETWORK_ICON },
  { name: "Postman", logo: simpleIcon("postman", "FF6C37") },
  { name: "JSON", logo: simpleIcon("json", "E9E2D2") },
  { name: "MySQL", logo: simpleIcon("mysql", "5E9BCB") },
  { name: "Asana", logo: simpleIcon("asana", "F06A6A") },
  { name: "AnyDesk", logo: simpleIcon("anydesk", "EF443B") },
  { name: "Remote Desktop", logo: REMOTE_ICON },
  { name: "SAP S/4HANA", logo: simpleIcon("sap", "0FAAFF") },
  { name: "Microsoft 365", logo: simpleIcon("microsoftoffice", "EB3C00") },
  { name: "Google Workspace", logo: simpleIcon("googleworkspace", "4285F4") },
  { name: "HTML5 & CSS3", logo: simpleIcon("html5", "E34F26") },
  { name: "Windows 10/11", logo: simpleIcon("windows11", "00A4EF") },
];

function createSkillTile(skill) {
  const logo = new Image();
  logo.className = "skill__logo";
  logo.alt = "";
  logo.src = skill.logo;
  logo.onerror = () => {
    const badge = document.createElement("span");
    badge.className = "skill__badge";
    badge.textContent = skill.name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    logo.replaceWith(badge);
  };

  const text = document.createElement("span");
  text.className = "skill__text";
  text.append(skill.name);
  if (skill.note) {
    const note = document.createElement("small");
    note.textContent = skill.note;
    text.append(note);
  }

  const tile = document.createElement("li");
  tile.append(logo, text);
  return tile;
}

$("pills").replaceChildren(...SKILLS.map(createSkillTile));

/* ---------- 4. Field notes (photo mosaic, full gallery, lightbox) ---------- */
// Files live in assets/images/library/photo-<id>.jpg
const PHOTOS = [
  {
    id: "01",
    cat: "Meetings",
    caption: "Project meeting with NKTI, SRIT, & MITSI",
  },
  {
    id: "02",
    cat: "Meetings",
    caption:
      "Coordination meeting with the NKTI Hemodialysis Department heads & SRIT team",
  },
  {
    id: "03",
    cat: "Interns",
    caption: "Hands-on training and Orientation of systems to Interns",
  },
  {
    id: "04",
    cat: "Data Center",
    caption: "Working inside the NKTI data center rack",
  },
  {
    id: "05",
    cat: "Data Center",
    caption: "Working inside NKTI data center",
  },
  {
    id: "07",
    cat: "Data Center",
    caption: "Huwawei storage installation in NKTI data center",
  },
  {
    id: "08",
    cat: "Trainings",
    caption: "Setting up for a system presentation",
  },
  {
    id: "09",
    cat: "Trainings",
    caption: "Hospital system demonstration for end users",
  },
  {
    id: "10",
    cat: "Trainings",
    caption: "Presenting the system to clinical staff; NKTI Doctors",
  },
  { id: "12", cat: "Interns", caption: "Orientation session to OLFU interns" },
  { id: "14", cat: "Meetings", caption: "Lab Department coordination meeting" },
  { id: "15", cat: "Meetings", caption: "Lab Department coordination meeting" },
  {
    id: "16",
    cat: "On-site",
    caption: "On-site support at the laboratory reception",
  },
  {
    id: "18",
    cat: "Meetings",
    caption:
      "Going through the system with laboratory section chief (Flow Cytometry)",
  },
  {
    id: "19",
    cat: "Meetings",
    caption:
      "Going through the system with laboratory section chief (Flow Cytometry)",
  },
  { id: "20", cat: "Meetings", caption: "Project meeting" },
  {
    id: "21",
    cat: "On-site",
    caption: "Supporting nursing staff with the system at the ward station",
  },
  {
    id: "22",
    cat: "On-site",
    caption: "Setting up the barcode label printer for the laboratory",
  },
  {
    id: "23",
    cat: "Meetings",
    caption: "System walkthrough with laboratory section chief (Molecular)",
  },
  {
    id: "24",
    cat: "On-site",
    caption: "Training nursing staff on the ward computers",
  },
  {
    id: "25",
    cat: "On-site",
    caption: "Walking the ward nurses through the system",
  },
  {
    id: "26",
    cat: "On-site",
    caption: "Explaining the system screen to a ward nurse",
  },
  { id: "27", cat: "On-site", caption: "Hands-on help at the nurses’ station" },
  { id: "28", cat: "On-site", caption: "Answering questions from ward staff" },
  {
    id: "29",
    cat: "On-site",
    caption: "Pointing out system features to ward staff",
  },
  {
    id: "30",
    cat: "On-site",
    caption: "One-on-one support at the nurses’ station",
  },
  { id: "31", cat: "On-site", caption: "On-site support at the ward" },
  {
    id: "32",
    cat: "On-site",
    caption: "Going over the system with ward staff",
  },
  { id: "33", cat: "On-site", caption: "Following up with ward staff" },
  {
    id: "34",
    cat: "Interns",
    caption: "Caloocan intern batch with their certificates of completion",
  },
  {
    id: "35",
    cat: "Interns",
    caption:
      "BestLink interns orientation training session in the training room",
  },
  { id: "36", cat: "Trainings", caption: "Fiber optic splicing demonstration" },
  {
    id: "37",
    cat: "Interns",
    caption: "Hospital system training for new batch of interns",
  },
  {
    id: "39",
    cat: "On-site",
    caption: "System demo with ward staff and head nurse",
  },
  {
    id: "40",
    cat: "On-site",
    caption: "Group walkthrough of the system with ward staff",
  },
  {
    id: "41",
    cat: "On-site",
    caption: "Supporting nursing staff at the ward station",
  },
  {
    id: "42",
    cat: "On-site",
    caption: "Walking ward staff and head nurse through the system",
  },
  {
    id: "43",
    cat: "Meetings",
    caption: "System presentation to BACK office department staff",
  },
  {
    id: "44",
    cat: "Data Center",
    caption: "Checking a network rack and CCTV at Department of Agriculture",
  },
];
const FEATURED_IDS = ["04", "10", "35", "36", "42", "43", "12", "20"];

const lightbox = $("lb");
const gallery = $("gallery");
const galleryGrid = $("g-grid");
const galleryChips = $("g-chips");

const photoSrc = (photo) => `${IMAGES}library/photo-${photo.id}.jpg`;

function openPhoto(photo) {
  $("lb-img").src = photoSrc(photo);
  $("lb-img").alt = photo.caption;
  $("lb-cap").textContent = photo.caption;
  lightbox.showModal();
}

function createPhotoButton(photo, showCaption = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.append(createImage(photoSrc(photo), photo.caption));
  if (showCaption) {
    const caption = document.createElement("span");
    caption.textContent = photo.caption;
    button.append(caption);
  } else {
    button.title = photo.caption;
  }
  button.addEventListener("click", () => openPhoto(photo));
  return button;
}

function showCategory(category) {
  galleryChips
    .querySelectorAll(".chip")
    .forEach((chip) =>
      chip.setAttribute("aria-pressed", String(chip.textContent === category)),
    );
  const matches = PHOTOS.filter(
    (p) => category === "All" || p.cat === category,
  );
  galleryGrid.replaceChildren(
    ...matches.map((photo) => createPhotoButton(photo)),
  );
}

// Featured mosaic
$("photos").append(
  ...FEATURED_IDS.map((id) =>
    createPhotoButton(
      PHOTOS.find((p) => p.id === id),
      true,
    ),
  ),
);

// Gallery filter chips
["All", ...new Set(PHOTOS.map((p) => p.cat))].forEach((category) => {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip";
  chip.textContent = category;
  chip.addEventListener("click", () => showCategory(category));
  galleryChips.append(chip);
});

$("see-all").textContent = `See all ${PHOTOS.length} photos`;
$("see-all").addEventListener("click", () => {
  showCategory("All");
  gallery.showModal();
});
$("g-close").addEventListener("click", () => gallery.close());
lightbox.addEventListener("click", () => lightbox.close());

/* ---------- 5. Certifications ---------- */
// Images live in assets/images/certificates/cert-01.jpg, cert-02.jpg, ...
const CERTS = [
  {
    title: "Networking Basics",
    issuer: "Cisco NetAcad and DICT",
    date: "17 Nov 2026",
  },
  {
    title: "Networking Devices and Initial Configuration",
    issuer: "Cisco NetAcad and DICT",
    date: "22 Nov 2026",
  },
  {
    title: "Network Addressing and Basic Troubleshooting",
    issuer: "Cisco NetAcad and DICT",
    date: "25 Nov 2026",
  },
  {
    title: "Network Support and Security",
    issuer: "Cisco NetAcad and DICT",
    date: "30 Nov 2026",
  },
  {
    title: "AI Fundamentals: Foundations for Understanding AI",
    issuer: "Cisco NetAcad, DICT and IBM",
    date: "10 Nov 2026",
  },
  {
    title: "AI Fundamentals: Language and Vision in AI",
    issuer: "Cisco NetAcad, DICT and IBM",
    date: "23 Nov 2026",
  },
  {
    title: "Digital Safety and Security Awareness",
    issuer: "Cisco NetAcad and DICT",
    date: "10 Nov 2026",
  },
];

const certTrack = $("c-track");
const certDialog = $("cd");

CERTS.forEach((cert, index) => {
  const file = `cert-${String(index + 1).padStart(2, "0")}.jpg`;
  const image = createImage(
    `${IMAGES}certificates/${file}`,
    `Certificate: ${cert.title}`,
  );

  const label = document.createElement("span");
  const issuer = document.createElement("small");
  issuer.textContent = `${cert.issuer} · ${cert.date}`;
  label.append(cert.title, issuer);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "cert";
  button.append(image, label);
  button.addEventListener("click", () => {
    $("cd-img").src = image.src;
    $("cd-img").alt = image.alt;
    $("cd-cap").textContent = `${cert.title} (${cert.issuer}, ${cert.date})`;
    certDialog.showModal();
  });

  const item = document.createElement("li");
  item.append(button);
  certTrack.append(item);
});

const scrollCerts = (direction) =>
  certTrack.scrollBy({
    left: direction * certTrack.clientWidth * 0.8,
    behavior: "smooth",
  });
$("c-prev").addEventListener("click", () => scrollCerts(-1));
$("c-next").addEventListener("click", () => scrollCerts(1));
certDialog.addEventListener("click", () => certDialog.close());

/* ---------- 6. Email menu (Gmail / mail app / copy) ---------- */
const mailButton = $("mail-btn");
const mailMenu = $("mail-menu");
const copyButton = $("mail-copy");

function setMailMenu(open) {
  mailMenu.hidden = !open;
  mailButton.setAttribute("aria-expanded", String(open));
}

mailButton.addEventListener("click", (event) => {
  event.stopPropagation();
  setMailMenu(mailMenu.hidden);
});
document.addEventListener("click", (event) => {
  if (!mailMenu.contains(event.target)) setMailMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMailMenu(false);
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copyButton.textContent = "Copied!";
  } catch {
    copyButton.textContent = EMAIL; // clipboard blocked: show the address instead
  }
  setTimeout(() => (copyButton.textContent = "Copy address"), 1800);
});

/* ---------- 7. Scroll reveal ---------- */
const revealObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }),
  { threshold: 0.15 },
);
document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));
