export const WHATSAPP = "https://chat.whatsapp.com/DpmeAHbJwSfHa6WPk45m1V";

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#mission", label: "Mission" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#memories", label: "Memories" },
  { href: "#sessions", label: "Sessions" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export const MENU_LINKS = [
  { href: "#about", label: "About" },
  { href: "#mission", label: "Mission" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#memories", label: "Memories" },
  { href: "#sessions", label: "Sessions" },
  { href: "#faq", label: "FAQ" },
  { href: "#partners", label: "Partners" },
  { href: "#contact", label: "Contact" },
];

export const TAPES = {
  top: ["Registration coming soon", "Road to Legacy 3.0", "Unlock potential", "Shape futures"],
  bottom: ["IT Legacy", "USJ · UOC · UOM", "IEEE SB USJ", "First years, first step"],
};

export type Stop = {
  title: string;
  text: string;
  status: "closed" | "next" | "upcoming" | "summit";
};

export const ROADMAP: Stop[] = [
  { title: "Organizing Committee Applications", text: "OC applications are no longer open. Thank you to everyone who applied.", status: "closed" },
  { title: "Delegate Registration", text: "First-year undergraduates secure their place at the summit.", status: "next" },
  { title: "Skill-Building Sessions", text: "Workshops that prepare delegates before the main event.", status: "upcoming" },
  { title: "Road to Legacy 3.0", text: "The flagship event: industry leaders, mentors and the whole community.", status: "summit" },
];

export const MEMORIES = [
  { src: "/assets/memories/mem6.jpg", href: "https://web.facebook.com/photo/?fbid=122128819454091765&set=pcb.122128823096091765" },
  { src: "/assets/memories/mem1-1.jpg", href: "https://web.facebook.com/photo/?fbid=122128783280091765&set=pcb.122128823096091765" },
  { src: "/assets/memories/mem1-2.jpg", href: "https://web.facebook.com/photo?fbid=122128788746091765&set=pcb.122128823096091765" },
  { src: "/assets/memories/mem2-1.jpg", href: "https://web.facebook.com/photo?fbid=122185867700091765&set=a.122119007798091765" },
];

export const SESSIONS = [
  { company: "WSO2", title: "Software Engineering", text: "Modern development practices and the future of software engineering, with hands-on examples and case studies." },
  { company: "TIQRI", title: "AI & Cybersecurity", text: "Where artificial intelligence meets the security challenges of today's digital landscape." },
  { company: "SPIL Glass Software", title: "Project Management & Business Analysis", text: "Strategic approaches to project execution and effective business analysis for modern organizations." },
  { company: "Mogo Games", title: "Game Development", text: "Building immersive games from concept to deployment with the latest tools in the industry." },
  { company: "Industry Leaders", title: "Panel Discussion", text: "Professionals on career growth, technology trends and professional development." },
  { company: "Popcorn Teams", title: "Motivational Speech", text: "Personal and professional transformation, leadership and achieving excellence in your career." },
];

export const FAQS = [
  { q: "What is Road to Legacy?", a: "Road to Legacy is an event designed to bridge the gap between industry leaders and aspiring IT professionals, giving students valuable insights, essential skills and career guidance." },
  { q: "What is the purpose of Road to Legacy?", a: "To unlock potential and shape futures: guiding first-year undergraduates to shape their journey with purpose while forging lasting connections across universities." },
  { q: "Who can attend?", a: "Road to Legacy is built for first-year undergraduates passionate about Information Technology. Delegate registration details will be shared when registration opens." },
  { q: "Who are the collaboration partners?", a: "The event is a collaboration between the IEEE Student Branch of the University of Sri Jayewardenepura and students from the University of Colombo and the University of Moratuwa." },
  { q: "What is IT Legacy?", a: "A community of IT students from UOM, USJ and UOC, united to explore technology, innovation and collaboration." },
  { q: "When does registration open?", a: "Delegate registration is coming soon. Follow IT Legacy and the IEEE Student Branch of USJ on social media so you don't miss it." },
];

export const PARTNER_GROUPS = [
  { title: "Sponsored by", items: [{ name: "IEEE Young Professionals", sub: "with IEEE Foundation" }] },
  { title: "Ecosystem partner", items: [{ name: "IEEE Young Professionals", sub: "Sri Lanka" }, { name: "StudPro" }] },
  { title: "Official collaboration", items: [{ name: "IEEE Students", sub: "with IEEE Foundation" }] },
  {
    title: "In collaboration with",
    items: [
      { name: "CS" },
      { name: "University of Kelaniya", sub: "IEEE Student Branch" },
      { name: "ACM", sub: "University of Colombo School of Computing" },
    ],
  },
];

export const SOCIALS = [
  { icon: "i-ig", href: "http://instagram.com/itlegacy.team", name: "Instagram", handle: "@itlegacy.team" },
  { icon: "i-fb", href: "http://facebook.com/ITlegacySL", name: "Facebook", handle: "IT Legacy SL" },
  { icon: "i-in", href: "http://linkedin.com/company/it-legacy", name: "LinkedIn", handle: "IT Legacy" },
  { icon: "i-wa", href: WHATSAPP, name: "WhatsApp", handle: "Join the network" },
];

export type Organizer = { name: string; role: string; photo?: string; email?: string; linkedin?: string };

// RTL 3.0 organizers: add entries here to show contact cards in the Contact section.
// e.g. { name: "", role: "Co-chief organizer", photo: "/assets/team/name.jpg", email: "", linkedin: "" }
export const TEAM: Organizer[] = [];
