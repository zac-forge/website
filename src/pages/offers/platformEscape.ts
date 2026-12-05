import { REALITY_CHECK_LABEL } from "../../lib/links";
import type { Offer } from "./types";

/**
 * Drew's follow-up of 2026-11-18: the page the handoff's three Platform
 * Escape paragraphs were waiting for, and the "What you get" list he gave.
 * The headline is the menu line. No FAQ was written, so the page has none,
 * and no hero or card icon exists yet (Misha), so the hero stays flat blue
 * and the "Other services" card has no icon.
 */
export const platformEscape: Offer = {
  path: "/platform-escape",
  navTitle: "Platform Escape",
  line: "Off WordPress or Wix, onto something you own",
  summary:
    "Think WordPress. A lot of simple business sites are on it because it's easy to update, but it's overkill, and it costs them in maintenance, security and speed.",
  title: "Platform Escape: off WordPress or Wix, onto something you own | ZAC Consulting",
  description:
    "We move simple sites off WordPress or Wix onto a lean setup you own. Every URL kept, faster on mobile, lower hosting cost, simple updates you can make yourself.",
  serviceName: "Platform Escape",
  serviceDescription:
    "Moves simple business sites off WordPress or Wix onto a lean setup the business owns: cheaper to run, faster, safer, easier to find in search, with simple updates the owner can still make.",
  heroTitle: "Platform Escape",
  eyebrow: "PLATFORM ESCAPE",
  h1: "Off WordPress or Wix, onto something you own",
  intro: [
    "Think WordPress. A lot of simple business sites are on it because it's easy to update, but it's overkill, and it costs them in maintenance, security and speed.",
    "We move you to a lean setup you own.",
    "We can do these all day long.",
  ],
  blocks: [
    {
      heading: "What you get",
      kind: "bullets",
      items: [
        "Every URL kept or redirected",
        "Every form tested",
        "Faster on mobile than before",
        "Lower monthly hosting cost",
        "Simple updates you can make yourself",
      ],
    },
  ],
  // The home page's CCCV case card, which links to its case study.
  proofCase: "calvary-chapel-conejo-valley",
  faq: [],
  cta: { label: REALITY_CHECK_LABEL, href: "/#contact" },
};
