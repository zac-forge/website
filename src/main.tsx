import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

// Self-hosted open fallback for Avenir, the board's face, which ships with
// Apple devices only. MB11 sets body copy in Avenir Light, hence the 300.
import "@fontsource/figtree/300.css";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/900.css";

import "./styles/globals.css";
import "./styles/motion.css";
import "./styles/layout.css";
import "./styles/interactive.css";
import App from "./App.tsx";

// Tells the inline script in index.html that the bundle started, so the
// scroll reveals keep their hidden state for the observer to lift.
(window as unknown as { __zac?: boolean }).__zac = true;

// The contact handler answers a form post at /api/contact with one of the
// prerendered result pages and names which in #contact-data. The router has
// no /api/contact route, so hydrating there swapped the result for the 404
// page. Moving the address to the page's own route first lets the router
// hydrate what the handler sent, and a reload shows the neutral page
// instead of posting the form again.
try {
  const sent = JSON.parse(document.getElementById("contact-data")?.textContent || "{}") as { variant?: string };
  if (sent.variant === "thanks" || sent.variant === "not-sent" || sent.variant === "error") {
    history.replaceState(null, "", `/contact/${sent.variant}`);
  }
} catch {
  // No data, or not JSON: an ordinary page load.
}

const root = document.getElementById("root")!;
const tree = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The production build prerenders this page to static HTML, so crawlers and
// assistants that do not execute JavaScript still receive the copy. Hydration
// adopts that markup instead of discarding it.
//
// The dev server serves the bare template, where #root contains only the
// <!--app-html--> placeholder, and hydrateRoot against that would report the
// entire tree as a mismatch. So the entry picks based on what is there.
//
// firstElementChild, not firstChild: the placeholder is a comment node, which
// is a child, so firstChild is truthy in dev and sends it down the wrong path.
if (root.firstElementChild) {
  hydrateRoot(root, tree);
} else {
  createRoot(root).render(tree);
}
