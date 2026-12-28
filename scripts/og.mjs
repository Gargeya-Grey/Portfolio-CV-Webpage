// Takes the share picture, public/og-image.png, from the running site, so that its letters, orange and
// portrait are always those of the page. Usage: node scripts/og.mjs [url]
// Then raise the ?v= in lib/seo.ts. PLAYWRIGHT is the path of an installed copy, as in check.mjs.
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)(
  process.env.PLAYWRIGHT ??
    `${homedir()}/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright`,
);
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 1200, height: 800 }, colorScheme: "light", reducedMotion: "reduce" });
await page.goto(process.argv[2] ?? "http://localhost:3108/", { waitUntil: "load" });
await page.addStyleTag({
  content: `.poster > :is(.bar, .cast, .line), .band { display: none !important; }
    .share { position: absolute; z-index: 5; top: 510px; font: 500 32px/1.22 var(--font-geist); letter-spacing: -0.016em; }`,
});
await page.evaluate(() => {
  const say = (words, side) => {
    const p = document.createElement("p");
    p.className = "share";
    p.style[side] = "36px";
    p.style.textAlign = side;
    p.innerText = words;
    document.querySelector(".poster").append(p);
  };
  say("AI engineer\nand founder", "left");
  say("How long\nhave you got?", "right");
});
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(4000); // the inks are printed one after the other
await page.screenshot({ path: fileURLToPath(new URL("../public/og-image.png", import.meta.url)), clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
