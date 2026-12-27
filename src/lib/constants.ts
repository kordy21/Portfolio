export const SITE_CONFIG = {
  name: "Mohamed Abdelhamed",
  nameAr: "محمد عبدالحميد",
  title: "Full-Stack Developer",
  titleAr: "مطور Full-Stack",
  email: "m.abdelhamed941@gmail.com",
  phone: "+20 155 725 0005",
  location: "Cairo, Egypt",
  locationAr: "القاهرة، مصر",
  github: "https://github.com/kordy21",
  linkedin: "https://www.linkedin.com/in/mohamed-abdelhamed-9a756320a",
  description:
    "Full-Stack Developer specializing in frontend, with 3+ years building production-ready web applications, admin dashboards, and business platforms.",
  descriptionAr:
    "مطور Full-Stack متخصص في الواجهة الأمامية، بخبرة تزيد على 3 سنوات في بناء تطبيقات ويب جاهزة للإنتاج.",
} as const;

// Set NEXT_PUBLIC_SITE_URL to the custom domain; Vercel's production URL is the fallback.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const NAV_LINKS = [
  { href: "/", key: "nav.home" },
  { href: "/about", key: "nav.about" },
  { href: "/projects", key: "nav.projects" },
  { href: "/experience", key: "nav.experience" },
  { href: "/contact", key: "nav.contact" },
] as const;

export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
