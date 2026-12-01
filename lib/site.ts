// Site-wide facts used by metadata, the sitemap, robots and structured data.

// Public URL of the site. Set NEXT_PUBLIC_SITE_URL to the real domain; on Vercel the production URL is used automatically.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "Road to Legacy 3.0";

export const SITE_TITLE = "Road to Legacy 3.0 — IT career guidance event by IEEE SB USJ";

export const SITE_DESCRIPTION =
  "Road to Legacy 3.0 is a career guidance and knowledge-sharing event for IT undergraduates, organised by the IEEE Student Branch of the University of Sri Jayewardenepura.";

export const ORGANIZER = "IEEE Student Branch, University of Sri Jayewardenepura";

export const KEYWORDS = [
  "Road to Legacy",
  "Road to Legacy 3.0",
  "RTL 3.0",
  "IEEE Student Branch USJ",
  "University of Sri Jayewardenepura",
  "IT career guidance",
  "IT undergraduates Sri Lanka",
  "AIESEC University of Moratuwa",
  "ACM Student Chapter UCSC",
  "IEEE Student Branch University of Kelaniya",
  "tech careers Sri Lanka",
];
