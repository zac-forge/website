import { Reveal } from "./Reveal";
import { Callout } from "./Callout";
import { FixExamples, Statement } from "./FixExamples";
import { step } from "../lib/reveal";
import { PRINCIPLES } from "../pages/principles";
import { FIX_HOME, FIX_GUARANTEE, FIX_GUARANTEE_TERMS, FIX_SCOPE_HEADING } from "../pages/offers/fixWeek";
import { OfferTile } from "./OfferTiles";
import { tileFor } from "./WhatWeFix";

/** The fixes a week covers, as the Partner section's tiles were until
 *  2026-12-04: the same tiles, text, and links, moved here (Drew). */
const SCOPE = ["/ai-visibility", "/platform-escape", "/accessibility"].map(tileFor);

/**
 * Fix, the second step of the page's spine: the Fix Week, labelled "The
 * Fix" in navigation, eyebrows, and buttons (Drew, 2026-11-12). MB11
 * 366:1368, 366:1367, 366:1370, on the ground. Since 2026-12-04 it follows
 * Misha's mock of 2026-12-03 (503:553 to 503:556, 503:599): his flag to the
 * right of the heading and intro, in place of the four-piece Z set, then
 * the three examples as before-and-after cards (FixExamples, shared with
 * /fix-week, which shows them at full length), then the guarantee as one
 * centred line under them with its terms, then "What a week can fix" as a
 * row of the Partner section's offer tiles on the ground (Drew, 2026-12-04,
 * for Misha to revise), a callout, and the link.
 */
export function FixWeek() {
  return (
    <section id="fix-week" className="section fix-week" aria-labelledby="fix-week-heading">
      <div className="container">
        <div className="art-split">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-step">Fix</span> <span className="eyebrow-name">The Fix</span>
            </p>
            <h2 className="h2" id="fix-week-heading">
              <span className="h-light">One week. Start with</span> what matters{" "}
              <span className="h-light">most.</span>
            </h2>
            <p className="section-intro copy">{FIX_HOME.intro}</p>
          </Reveal>
          <div className="art-split-art art-split-art--fixweek" aria-hidden="true">
            <img src="/art/fix-flag.svg" width={322} height={305} alt="" loading="lazy" />
          </div>
        </div>

        <Reveal stagger>
          <h3 className="h3 fix-week-examples-heading reveal-item" style={step(0)}>
            {FIX_HOME.examplesHeading}
          </h3>
          <FixExamples examples={FIX_HOME.examples} first={1} />
        </Reveal>

        <Reveal>
          <Statement>
            {FIX_GUARANTEE} {FIX_GUARANTEE_TERMS}
          </Statement>
        </Reveal>

        <Reveal stagger className="fix-scope">
          <h3 className="h3 fix-week-examples-heading reveal-item" style={step(0)}>
            {FIX_SCOPE_HEADING}
          </h3>
          <ul className="fix-grid fix-grid--related fix-grid--ground" data-count={SCOPE.length}>
            {SCOPE.map((tile, i) => (
              <OfferTile tile={tile} index={i + 1} key={tile.title} />
            ))}
          </ul>
        </Reveal>

        <Reveal className="fix-week-close">
          <Callout>{PRINCIPLES.fix}</Callout>
          <a className="text-link" href="/fix-week">
            <span>What the Fix covers</span> <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
