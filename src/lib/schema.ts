/**
 * JSON-LD per route, server-rendered by scripts/prerender.mjs.
 *
 * Rules from docs/site-copy-v5.md: ProfessionalService for ZAC Consulting, a
 * Person for each principal from src/pages/team.ts (all three named since
 * 2026-11-18, Drew; Andrew is the founder), one Service per live offer with provider ZAC Consulting (the Reality
 * Check, the Fix Week, AI Visibility, Accessibility and Performance, Web
 * Partner, and the Brand System once its flag is on), and FAQPage on each
 * offer page and on /faq (moved off the home page, 2026-11-17), matching the
 * visible questions exactly, and a two-step BreadcrumbList (Home, then the
 * page) on each offer page, /faq, /about, and /case-studies. An offer page with no
 * questions carries no FAQPage. No offers, no price properties,
 * anywhere.
 */
import { LIVE_OFFERS } from "../pages/offers";
import { FAQ } from "../pages/faq";
import type { Offer } from "../pages/offers";
import { HOME_META, FAQ_META, ABOUT_META, CASE_STUDIES_META, canonical } from "./meta";
import { TEAM } from "../pages/team";
import { CONTACT_EMAIL } from "./links";
import { SITE_URL, SITE_NAME, OG_IMAGE } from "./site";

const ORG_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#andrew-johnston`;

const organization = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: "ZAC",
  legalName: "ZAC Consulting LLC",
  url: `${SITE_URL}/`,
  // The v3 lockup.webp this used to name was retired with the redesign and
  // no longer exists. The 180px raster mark stands in, since search engines
  // do not take SVG for a logo.
  logo: `${SITE_URL}/brand/favicon-180.png`,
  image: OG_IMAGE,
  email: CONTACT_EMAIL,
  description: HOME_META.description,
  // Country only: no region, city, or street (Drew, 2026-11-17; the region
  // was HI from 2026-11-13, CA before that).
  address: {
    "@type": "PostalAddress",
    addressCountry: "US",
  },
  areaServed: "US",
  // sameAs (LinkedIn) is an open slot in the copy deck: no URL was supplied.
  founder: { "@id": PERSON_ID },
};

const people = TEAM.map((m) => ({
  "@type": "Person",
  "@id": m.slug === "andrew-johnston" ? PERSON_ID : `${SITE_URL}/#${m.slug}`,
  name: m.name,
  jobTitle: m.role,
  description: m.bio.join(" "),
  worksFor: { "@id": ORG_ID },
}));

function service(name: string, description: string, url?: string, alternateName?: string) {
  return {
    "@type": "Service",
    name,
    ...(alternateName ? { alternateName } : {}),
    description,
    provider: { "@id": ORG_ID },
    ...(url ? { url } : {}),
  };
}

/** FAQPage from the visible questions and answers, word for word. */
function faqPage(faq: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: plainText(f.question),
      acceptedAnswer: { "@type": "Answer", text: plainText(f.answer) },
    })),
  };
}

/** Drops the [text](/path) link markup an answer may carry, keeping the text. */
function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, (_match, label: string) => label);
}

function services() {
  return LIVE_OFFERS.map((o) => service(o.serviceName, o.serviceDescription, canonical(o.path), o.serviceAlternateName));
}

export function homeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [organization, ...people, ...services()],
  };
}

export function offerSchema(offer: Offer) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": canonical(offer.path),
        url: canonical(offer.path),
        name: offer.title,
        description: offer.description,
        isPartOf: { "@type": "WebSite", url: `${SITE_URL}/`, name: SITE_NAME },
        about: { "@id": ORG_ID },
      },
      service(offer.serviceName, offer.serviceDescription, canonical(offer.path), offer.serviceAlternateName),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: offer.navTitle, item: canonical(offer.path) },
        ],
      },
      ...(offer.faq.length ? [faqPage(offer.faq)] : []),
    ],
  };
}

/** /faq: the page, Home then FAQ, and the questions. */
export function faqSchema() {
  const url = canonical(FAQ_META.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: FAQ_META.title,
        description: FAQ_META.description,
        isPartOf: { "@type": "WebSite", url: `${SITE_URL}/`, name: SITE_NAME },
        about: { "@id": ORG_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "FAQ", item: url },
        ],
      },
      faqPage(FAQ),
    ],
  };
}

/** /about: the page, Home then About, and the three principals. */
export function aboutSchema() {
  const url = canonical(ABOUT_META.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": url,
        url,
        name: ABOUT_META.title,
        description: ABOUT_META.description,
        isPartOf: { "@type": "WebSite", url: `${SITE_URL}/`, name: SITE_NAME },
        about: { "@id": ORG_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "About", item: url },
        ],
      },
      ...people,
    ],
  };
}

/** /case-studies: the page and Home then Case studies. The cases are not
 *  listed here: CCCV stays out of the schema until its domain is live. */
export function caseStudiesSchema() {
  const url = canonical(CASE_STUDIES_META.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: CASE_STUDIES_META.title,
        description: CASE_STUDIES_META.description,
        isPartOf: { "@type": "WebSite", url: `${SITE_URL}/`, name: SITE_NAME },
        about: { "@id": ORG_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Case studies", item: url },
        ],
      },
    ],
  };
}

export function schemaFor(path: string) {
  if (path === CASE_STUDIES_META.path) return caseStudiesSchema();
  if (path === FAQ_META.path) return faqSchema();
  if (path === ABOUT_META.path) return aboutSchema();
  const offer = LIVE_OFFERS.find((o) => o.path === path);
  return offer ? offerSchema(offer) : homeSchema();
}
