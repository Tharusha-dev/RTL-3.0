// Whether delegate registration is currently open
export const REGISTRATION_OPEN = true;

// RTL 3.0 delegate WhatsApp group
export const WHATSAPP = "https://chat.whatsapp.com/FUEnBoeTh5z7urAB4RrgyN?s=cl&p=a&iam=2";

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#mission", label: "Mission" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#memories", label: "Memories" },
  { href: "#speakers", label: "Speakers" },
  { href: "#sessions", label: "Sessions" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export const MENU_LINKS = [
  { href: "#about", label: "About" },
  { href: "#mission", label: "Mission" },
  { href: "#community", label: "Community" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#memories", label: "Memories" },
  { href: "#speakers", label: "Speakers" },
  { href: "#sessions", label: "Sessions" },
  { href: "#faq", label: "FAQ" },
  { href: "#partners", label: "Partners" },
  { href: "#contact", label: "Contact" },
];

// The organizing committee from each university (from the official RTL 3.0 description).
export const CAMPUSES = [
  { code: "USJ", name: "University of Sri Jayewardenepura", committee: "IEEE Student Branch", role: "Organizer" },
  { code: "UoC", name: "University of Colombo", committee: "ACM Student Chapter of UCSC", role: "In collaboration" },
  { code: "UoM", name: "University of Moratuwa", committee: "AIESEC in the University of Moratuwa", role: "In collaboration" },
  { code: "UoK", name: "University of Kelaniya", committee: "IEEE Student Branch", role: "In collaboration" },
];

export type Stop = {
  title: string;
  text: string;
  status: "closed" | "next" | "upcoming" | "summit";
};

export const ROADMAP: Stop[] = [
  { title: "Organizing committee applications", text: "OC applications are no longer open. Thank you to everyone who applied.", status: "closed" },
  { title: "Delegate registration", text: "First-year undergraduates secure their place at the summit.", status: "next" },
  { title: "Road to Legacy 3.0", text: "The flagship event: industry leaders, mentors and the whole community.", status: "summit" },
];

// Photos from past Road to Legacy events (the RTL 2.0 site's archive). The hero shot shows a Road to Legacy 1.0 banner,
// so captions name the series, not a specific edition, unless the photo itself shows which one.
export const HERO_PHOTO = { src: "/assets/photos/rtl1-guest-speech.jpg", alt: "A guest speaker at the podium during Road to Legacy 1.0" };

export const PHOTOS = {
  hall: { src: "/assets/memories/mem6.jpg", alt: "First-year delegates filling the hall at a past Road to Legacy" },
  stage: { src: "/assets/memories/mem1-2.jpg", alt: "Student organizers at the laptop on stage during Road to Legacy 1.0" },
  delegates: { src: "/assets/memories/mem2-1.jpg", alt: "Delegates from three universities together on the steps at the Road to Legacy 2.0 meetup" },
};

// Memories as photo chapters: one pinned photo that changes as the visitor scrolls through the three chapters.
export const CHAPTERS = [
  { title: "A full hall of first-years", text: "Delegates from different universities in one room, hearing how people found their way into the industry.", photo: PHOTOS.hall, href: "https://web.facebook.com/photo/?fbid=122128819454091765&set=pcb.122128823096091765" },
  { title: "Run by students", text: "Student organizers run every part of the day, on the stage and behind it.", photo: PHOTOS.stage, href: "https://web.facebook.com/photo?fbid=122128788746091765&set=pcb.122128823096091765" },
  { title: "Friends from three campuses", text: "Delegates from USJ, UOC and UOM together at the RTL 2.0 meetup, the network the event is built for.", photo: PHOTOS.delegates, href: "https://web.facebook.com/photo?fbid=122185867700091765&set=a.122119007798091765" },
];

// Confirmed RTL 3.0 speakers from the event's speaker details sheet.
const SP = "/assets/rtl3-speakers";
export const CURRENT_SPEAKERS = [
  { name: "Shehan Sangeeth Perera Balasuriya", roles: ["Director, LEVELSTAIR", "Academic Instructor, SCU", "BSc (Hons) Computer Science | University of Bedfordshire", "MSc Big Data Analytics (Reading) | Robert Gordon University"], session: "Game Development", photo: `${SP}/shehan.jpeg`, linkedin: "https://www.linkedin.com/" },
  { name: "Tharindu Kalhara", roles: ["DevOps & Cloud Platforms Engineer - Associate", "AWS Community Builder & AWS Certified Solutions Architect", "Founder of Cloud Iskole & CCSL Community", "Visiting Lecturer at IDET & PSR Academy", "YouTuber & Content Creator", "BICT (Hons) Specialized in Software Engineering (UG)"], session: "Cloud", photo: `${SP}/tharindu.png`, linkedin: "https://www.linkedin.com/in/tharinduk001/" },
  { name: "Fahad Farook", roles: ["International Trainer", "Certified Transformative Coach", "Co-Founder of Popcorn Teams", "Co-Founder of Beast Nation Fitness"], session: "Motivational Speech", photo: `${SP}/fahad.png`, linkedin: "https://www.linkedin.com/in/ffarook/" },
  { name: "Uvindu Dharmawardana", roles: ["Senior Site Reliability Engineer", "Choreo Labs (WSO2)"], session: "Software Engineering & DevOps", photo: `${SP}/uvindu.jpg`, linkedin: "https://www.linkedin.com/in/uvindu-dharmawardana-57aa13143/" },
  { name: "Rukshan J. Senanayaka", roles: ["Research Scholar & Visiting Lecturer, University of Moratuwa", "Consultant - Associate Technical Lead, Allion Technologies"], session: "Data Engineering and Enterprise Technology", photo: `${SP}/rukshan.png`, linkedin: "https://www.linkedin.com/in/rukshanjs/" },
];

// "What do you enjoy?" picker above the sessions: each interest points at the RTL 2.0 talks that match it.
export const INTERESTS = [
  { id: "build", label: "Building software", sessions: [0, 4] },
  { id: "secure", label: "Security and AI", sessions: [1] },
  { id: "games", label: "Making games", sessions: [3] },
  { id: "lead", label: "Leading teams", sessions: [2, 5] },
];

export type Speaker = { name: string; role: string; photo: string };

const S = "/assets/speakers";

// RTL 2.0 lineup, from the RTL 2.0 site. Roles are the first title each speaker listed.
export const SESSIONS: { company: string; title: string; text: string; speakers: Speaker[] }[] = [
  {
    company: "WSO2",
    title: "Software engineering",
    text: "Modern development practices and the future of software engineering, with hands-on examples and case studies.",
    speakers: [
      { name: "Omal Wijegunawardana", role: "Senior Software Engineer, WSO2", photo: `${S}/omal.jpg` },
      { name: "Nipuni Paaris", role: "Associate Technical Lead, WSO2", photo: `${S}/nipuni-se.jpg` },
    ],
  },
  {
    company: "TIQRI",
    title: "AI and cybersecurity",
    text: "Where artificial intelligence meets the security challenges of today's digital landscape.",
    speakers: [
      { name: "Nipuna Ruhunage", role: "Security Architect", photo: `${S}/nipuna.jpg` },
      { name: "Shamali Weerasinghe", role: "Associate Tech Lead, TIQRI", photo: `${S}/shamali.jpg` },
    ],
  },
  {
    company: "SPIL Glass Software",
    title: "Project management and business analysis",
    text: "Strategic approaches to project execution and effective business analysis for modern organizations.",
    speakers: [{ name: "Hashy Perera", role: "Deputy Head of Operations", photo: `${S}/hashini.jpg` }],
  },
  {
    company: "Mogo Games",
    title: "Game development",
    text: "Building games from concept to deployment with the tools the industry uses today.",
    speakers: [
      { name: "Dakshina Wijayakulathilaka", role: "Lead Game Developer", photo: `${S}/dakshina.jpg` },
      { name: "Dimuth Jayawardena", role: "Senior Game Developer", photo: `${S}/dimuthu.jpg` },
    ],
  },
  {
    company: "Industry leaders",
    title: "Panel discussion",
    text: "Professionals on career growth, technology trends and professional development.",
    speakers: [
      { name: "Dulaj Prabasha", role: "Software Engineer, WSO2", photo: `${S}/dulaj.jpg` },
      { name: "Rukshan Senanayake", role: "Software Engineer, Enzi LLC", photo: `${S}/rukshan.jpg` },
      { name: "Vishwajith Weerasinghe", role: "Co-founder, DevX Technologies", photo: `${S}/vihvajith.jpg` },
    ],
  },
  {
    company: "Popcorn Teams",
    title: "Motivational speech",
    text: "Personal and professional growth, leadership and doing excellent work in your career.",
    speakers: [{ name: "Fahad Farook", role: "Co-founder, Popcorn Teams", photo: `${S}/farook.jpg` }],
  },
];

export const FAQS = [
  { q: "What is Road to Legacy 3.0?", a: "Road to Legacy 3.0 is a career guidance and knowledge-sharing event organised by the IEEE Student Branch of the University of Sri Jayewardenepura." },
  { q: "What will I get out of it?", a: "Through industry-led sessions, interactive activities and networking opportunities, it helps undergraduates explore career paths and prepare for their future in the IT industry." },
  { q: "Who can attend?", a: "Undergraduates who want to build a career in the IT industry. Delegate registration is open now." },
  {
    q: "Who are the collaboration partners?",
    a: "Road to Legacy 3.0 is organised by the IEEE Student Branch of the University of Sri Jayewardenepura, in collaboration with AIESEC in the University of Moratuwa, the ACM Student Chapter of UCSC, and the IEEE Student Branch of the University of Kelaniya.",
  },
  { q: "What is IT Legacy?", a: "A community of IT students from UOM, USJ and UOC, united to explore technology, innovation and collaboration." },
  { q: "When does registration open?", a: "Delegate registration is open now! Register online to secure your place, and follow IT Legacy and the IEEE Student Branch of USJ for updates." },
];

export type Partner = { name: string; logo?: string; badge?: boolean };

const P = "/assets/partners";

export const PARTNER_GROUPS: { title: string; items: Partner[] }[] = [
  { title: "Sponsored by", items: [{ name: "IEEE Young Professionals and IEEE Foundation", logo: `${P}/yp-foundation.png` }] },
  {
    title: "Ecosystem partners",
    items: [
      { name: "IEEE Young Professionals Sri Lanka", logo: `${P}/ieee-yp-sl.png` },
      { name: "StudPro", logo: `${P}/studpro.png` },
    ],
  },
  {
    title: "Official collaboration",
    items: [
      { name: "IEEE Students", logo: `${P}/ieee-students.png` },
      { name: "IEEE Foundation", logo: `${P}/ieee-foundation.png` },
      { name: "IEEE Foundation Donor Supported Program", logo: `${P}/foundation-donor.jpg`, badge: true },
    ],
  },
  {
    title: "In collaboration with",
    items: [
      { name: "AIESEC in the University of Moratuwa", logo: `${P}/aiesec-uom.png`, badge: true },
      { name: "University of Kelaniya IEEE Student Branch", logo: `${P}/uok-ieee-sb.png` },
      { name: "ACM Student Chapter, University of Colombo School of Computing", logo: `${P}/acm-ucsc.svg` },
    ],
  },
];

// Logo row under the hero, shown in white. `raw` logos are already white and skip the white-out filter.
export const LOGO_ROW: { src: string; alt: string; raw?: boolean; tall?: boolean; big?: boolean }[] = [
  { src: "/assets/logos/usj-ieee-sb-white.png", alt: "IEEE Student Branch, University of Sri Jayewardenepura", raw: true },
  { src: `${P}/aiesec-uom-white.png`, alt: "AIESEC in the University of Moratuwa", raw: true, tall: true },
  { src: `${P}/uok-ieee-sb-white.png`, alt: "IEEE Student Branch, University of Kelaniya", raw: true },
  { src: `${P}/ieee-yp.png`, alt: "IEEE Young Professionals", tall: true },
  { src: `${P}/ieee-foundation.png`, alt: "IEEE Foundation" },
  { src: `${P}/ieee-students.png`, alt: "IEEE Students", tall: true },
  { src: `${P}/ieee-yp-sl-white.png`, alt: "IEEE Young Professionals Sri Lanka", raw: true },
  { src: `${P}/studpro.png`, alt: "StudPro" },
  { src: `${P}/acm-ucsc-white.svg`, alt: "ACM Student Chapter, UCSC", raw: true, tall: true },
];

export const SOCIALS = [
  // IEEE Student Branch, University of Sri Jayewardenepura (tracking parameters stripped from the shared links)
  { icon: "i-ig", href: "https://www.instagram.com/usj.ieee/", name: "Instagram", handle: "@usj.ieee" },
  { icon: "i-fb", href: "https://www.facebook.com/ieee.usjp/", name: "Facebook", handle: "IEEE SB USJ" },
  { icon: "i-in", href: "https://lk.linkedin.com/company/ieee-student-branch-usj", name: "LinkedIn", handle: "IEEE Student Branch USJ" },
  { icon: "i-yt", href: "https://www.youtube.com/@ieeestudentbranch-usj", name: "YouTube", handle: "@ieeestudentbranch-usj" },
  { icon: "i-wa", href: WHATSAPP, name: "WhatsApp", handle: "Join the RTL 3.0 delegate group" },
];

export type ContactPerson = {
  name: string;
  role: "Chair" | "Co-Chair";
  campus: string;
  university: string;
  phone: string;
  email: string;
  linkedin: string;
};

// RTL 3.0 contact persons, ordered Chair first followed by Co-Chairs. `phone` is the local number; tel: links add +94.
export const CONTACTS: ContactPerson[] = [
  { name: "Dahamci Wijesiriwardana", role: "Chair", campus: "USJ", university: "University of Sri Jayewardenepura", phone: "076 720 0651", email: "wijesiriwardandahamci@gmail.com", linkedin: "https://www.linkedin.com/in/dahamci-wijesiriwardana-9830732b3" },
  { name: "Raihan Muieen", role: "Co-Chair", campus: "USJ", university: "University of Sri Jayewardenepura", phone: "076 684 3717", email: "raihanmuieen994@gmail.com", linkedin: "https://www.linkedin.com/in/raihan-muieen" },
  { name: "Sadeepa Herath", role: "Co-Chair", campus: "UoM", university: "University of Moratuwa", phone: "070 590 5313", email: "sadeepanherath@gmail.com", linkedin: "https://www.linkedin.com/in/sadeepanherath" },
  { name: "Dinara Wickrama", role: "Co-Chair", campus: "UCSC", university: "University of Colombo School of Computing", phone: "071 438 6802", email: "thiyuminidinara@gmail.com", linkedin: "https://www.linkedin.com/in/dinara-wickrama-a60780267" },
  { name: "Dimuth Samarakoon", role: "Co-Chair", campus: "UoK", university: "University of Kelaniya", phone: "075 601 9029", email: "dimuth13972@gmail.com", linkedin: "https://www.linkedin.com/in/dimuth-samarakoon-30006838b" },
];

/** tel: href for a local Sri Lankan number, e.g. "071 438 6802" -> "tel:+94714386802". */
export const telHref = (phone: string) => `tel:+94${phone.replace(/\D/g, "").replace(/^0/, "")}`;
