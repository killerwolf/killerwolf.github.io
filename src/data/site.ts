// Canonical host. www.h4md1.fr currently 301s to the apex, so the apex is what gets advertised.
// (public/CNAME is the apex), so the apex is used for canonical, og:url, JSON-LD and the sitemap.
export const SITE_URL = 'https://h4md1.fr';

export const links = {
  linkedin: 'https://www.linkedin.com/in/hamdilaadhari',
  github: 'https://github.com/killerwolf',
  devto: 'https://dev.to/hamdi_laadhari',
  privacy: '/privacy/',
} as const;

const ogImage = `${SITE_URL}/assets/og-frame-title.jpg`;

export const metaByLang = {
  en: {
    title: 'Hamdi Laadhari · AI Engineer (GenAI) · Software Engineer turned AI Engineer',
    description:
      'Hamdi Laadhari, former Tech Lead at Prisma Media, MSc AI student (EPITA × EM Normandie). Seeking a 6-month Applied AI / Forward Deployed internship from Feb 2027.',
    // LinkedIn shows this text on a shared link, before anyone clicks. It has to carry the name,
    // the role and the differentiator, not the tagline used on the page itself.
    ogTitle: 'Hamdi Laadhari — AI Engineer (GenAI), former Tech Lead at Prisma Media',
    ogImageAlt: 'Cut-paper title frame: from software engineer to AI engineer',
    ogLocale: 'en_GB',
    ogImage,
  },
  fr: {
    title: 'Hamdi Laadhari · AI Engineer (IA générative) · De développeur à ingénieur IA',
    description:
      'Hamdi Laadhari, ex-Tech Lead Prisma Media, en MSc IA (EPITA × EM Normandie). Cherche un stage de 6 mois, Applied AI / Forward Deployed, dès février 2027.',
    ogTitle: 'Hamdi Laadhari — AI Engineer (IA générative), ex-Tech Lead Prisma Media',
    ogImageAlt: 'Titre en papier découpé : de software engineer à AI engineer',
    ogLocale: 'fr_FR',
    ogImage,
  },
} as const;

export const meta = metaByLang.en;

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Hamdi Laadhari',
  jobTitle: 'AI Engineer',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/assets/hamdi-ai-cap.png`,
  sameAs: [links.linkedin, links.github, links.devto],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'ESIGELEC' },
  affiliation: [
    { '@type': 'CollegeOrUniversity', name: 'EPITA' },
    { '@type': 'CollegeOrUniversity', name: 'EM Normandie' },
  ],
  knowsAbout: [
    'Generative AI',
    'Large Language Models',
    'Model Context Protocol',
    'Python',
    'Symfony',
    'Elasticsearch',
  ],
};

export const GA_ID: string | undefined = import.meta.env.PUBLIC_GA_MEASUREMENT_ID || undefined;
