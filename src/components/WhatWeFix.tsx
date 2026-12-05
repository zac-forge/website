import { Reveal } from "./Reveal";
import { Callout } from "./Callout";
import { TileBody, capsuleStyle, offerTile } from "./OfferTiles";
import { LIVE_OFFERS } from "../pages/offers";
import type { Tile } from "./OfferTiles";
import { step } from "../lib/reveal";
import { PRINCIPLES } from "../pages/principles";

/**
 * One tile since 2026-12-04 (Drew): Web Partner. The AI Visibility, Platform
 * Escape, and Accessibility tiles moved, text and links unchanged, to the
 * home Fix section under "What a week can fix" (FixWeek.tsx). Before that
 * there were four (pass 1 handoff, 2026-11-22), and six before that. A tile
 * is a title, one line from the offer's own data (`line`, `tileLine`, which
 * the header menu also reads), and its link.
 */
export const tileFor = (path: string): Tile => {
  const offer = LIVE_OFFERS.find((o) => o.path === path)!;
  return offerTile(offer, `See ${offer.navTitle}`);
};
const LEAD = tileFor("/web-partner");

/**
 * Partner, the third step of the page's spine, on the blue band 394:1893
 * (cut top left, curve bottom right), MB11 376:1756 and 376:1755. Web
 * Partner's tile alone, the full width (`fix-grid--solo`, 2026-12-04, for
 * Misha to revise): its words on the left, the ownership callout from the removed How
 * we work section's Partner step in an inset panel under them, and Misha's
 * two-piece Z (370:1640, 370:1657, from that same section) set large on the
 * right inside dotted orbits. Tiles are a darker tint of the band, so white
 * text gains contrast on them (5.73:1 at the lightest) and the yellow
 * titles, 24px bold and up, stay large text (3.99:1).
 */
export function WhatWeFix() {
  return (
    <section
      id="what-we-do"
      className="what-we-fix band band--blue fixes-band"
      aria-labelledby="what-we-do-heading"
    >
      <div className="container">
        <Reveal className="what-we-fix-head">
          <p className="eyebrow">Partner</p>
          <h2 className="h2" id="what-we-do-heading">
            <span className="h-light">When</span> the Check <span className="h-light">calls for</span>{" "}
            more
          </h2>
        </Reveal>
        <Reveal stagger>
          <ul className="fix-grid fix-grid--solo">
            <li className="fix fix--lead reveal-item" style={{ ...step(0), ...capsuleStyle(LEAD.link.href) }}>
              {/* Its accent, as on the other tiles (Drew, 2026-11-22). */}
              <span className="fix-capsule" aria-hidden="true" />
              <div className="fix-lead-copy">
                <TileBody tile={LEAD} lead />
                <Callout>{PRINCIPLES.partner}</Callout>
              </div>
              <div className="fix-lead-art" aria-hidden="true">
                <svg className="fix-orbits" viewBox="0 0 320 320" focusable="false">
                  <circle cx="160" cy="160" r="156" />
                  <circle cx="160" cy="160" r="112" />
                  <circle cx="160" cy="160" r="66" />
                </svg>
                <img className="fix-lead-z fix-lead-z--a" src="/art/mb11/howwework-art-a.svg" width={183} height={110} alt="" loading="lazy" />
                <img className="fix-lead-z fix-lead-z--b" src="/art/mb11/howwework-art-b.svg" width={118} height={71} alt="" loading="lazy" />
              </div>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
