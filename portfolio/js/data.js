/* Karylle DC Buendia | portfolio content
   This file is content only: edit the lists below to change the site.
   Rendering logic lives in main.js. */

/* ---------- Rollout stages (case study) ---------- */
export const STAGES = [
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

/* ---------- Skills ---------- */
// Brand logos come from the Simple Icons CDN: cdn.simpleicons.org/<slug>/<hex colour>.
// Tip: download the SVGs into assets/icons/ and point `logo` there to drop the third-party request.
// If a logo fails to load, main.js shows a small letter badge instead.
const simpleIcon = (slug, color) =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

const lineIcon = (shapes) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FFBD59" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${shapes}</svg>`,
  );

const NETWORK_ICON = lineIcon(
  '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5l-5.5 5.5M12 11.5l5.5 5.5"/>',
);
const REMOTE_ICON = lineIcon(
  '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
);

export const SKILLS = [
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

/* ---------- Field notes ---------- */
// Files live in assets/images/library/photo-<id>.jpg
export const PHOTOS = [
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
    caption: "Hands-on training and orientation of systems to interns",
  },
  {
    id: "04",
    cat: "Data Center",
    caption: "Working inside the NKTI data center rack",
  },
  { id: "05", cat: "Data Center", caption: "Working inside NKTI data center" },
  {
    id: "07",
    cat: "Data Center",
    caption: "Huawei storage installation in NKTI data center",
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

// Order matters: style.css gives the 1st tile a 2x2 slot and the 4th a 2x1 slot.
export const FEATURED_PHOTO_IDS = [
  "04",
  "10",
  "35",
  "36",
  "42",
  "43",
  "12",
  "20",
];

/* ---------- Certifications ---------- */
// Files live in assets/images/certificates/. `file` is explicit so reordering this list can't mismatch images.
export const CERTS = [
  {
    file: "cert-01.jpg",
    title: "Networking Basics",
    issuer: "Cisco NetAcad and DICT",
    date: "17 Nov 2026",
  },
  {
    file: "cert-02.jpg",
    title: "Networking Devices and Initial Configuration",
    issuer: "Cisco NetAcad and DICT",
    date: "22 Nov 2026",
  },
  {
    file: "cert-03.jpg",
    title: "Network Addressing and Basic Troubleshooting",
    issuer: "Cisco NetAcad and DICT",
    date: "25 Nov 2026",
  },
  {
    file: "cert-04.jpg",
    title: "Network Support and Security",
    issuer: "Cisco NetAcad and DICT",
    date: "30 Nov 2026",
  },
  {
    file: "cert-05.jpg",
    title: "AI Fundamentals: Foundations for Understanding AI",
    issuer: "Cisco NetAcad, DICT and IBM",
    date: "10 Nov 2026",
  },
  {
    file: "cert-06.jpg",
    title: "AI Fundamentals: Language and Vision in AI",
    issuer: "Cisco NetAcad, DICT and IBM",
    date: "23 Nov 2026",
  },
  {
    file: "cert-07.jpg",
    title: "Digital Safety and Security Awareness",
    issuer: "Cisco NetAcad and DICT",
    date: "10 Nov 2026",
  },
];
