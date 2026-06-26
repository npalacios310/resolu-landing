// Capture responsive screenshots (per theme) for the design-critic loop.
// Usage: node scripts/shot.mjs [url] [label] [theme=dark|light]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const TARGET = process.argv[2] || "http://localhost:3000/";
const LABEL = process.argv[3] || "r1";
const THEME = process.argv[4] === "light" ? "light" : "dark";
const OUT = "screenshots/";
mkdirSync(OUT, { recursive: true });

const WIDTHS = [
  { w: 360, h: 800, name: "mobile" },
  { w: 768, h: 1024, name: "tablet" },
  { w: 1280, h: 900, name: "desktop" },
];

async function settle(page) {
  // Force all scroll-reveal wrappers to their settled state (deterministic capture).
  await page
    .addStyleTag({ content: ".reveal{opacity:1 !important; transform:none !important;}" })
    .catch(() => {});
  await page.waitForTimeout(900);
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
}

async function newCtx(browser, width, height) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  await ctx.addInitScript((t) => {
    try { localStorage.setItem("resolu-theme", t); } catch (e) {}
  }, THEME);
  return ctx;
}

const browser = await chromium.launch();
try {
  // 1) Full-page overviews
  for (const { w, h, name } of WIDTHS) {
    const ctx = await newCtx(browser, w, h);
    const page = await ctx.newPage();
    await page.goto(TARGET, { waitUntil: "networkidle", timeout: 60000 });
    await settle(page);
    const file = `${OUT}${LABEL}-${THEME}-overview-${name}-${w}.png`;
    await page.screenshot({ path: file, fullPage: true });
    console.log("saved", file);
    await ctx.close();
  }

  // 2) Per-section crops at desktop + mobile
  for (const { w, name } of [
    { w: 1280, name: "desktop" },
    { w: 360, name: "mobile" },
  ]) {
    const ctx = await newCtx(browser, w, 900);
    const page = await ctx.newPage();
    await page.goto(TARGET, { waitUntil: "networkidle", timeout: 60000 });
    await settle(page);

    const header = await page.$("header");
    if (header) {
      const hfile = `${OUT}${LABEL}-${THEME}-sec00-header-${name}.png`;
      await header.screenshot({ path: hfile });
      console.log("saved", hfile);
    }
    await page.addStyleTag({ content: "header{display:none !important}" });

    const blocks = await page.$$("main section, footer");
    let i = 1;
    for (const el of blocks) {
      const id = await el.evaluate((n) => n.id || n.tagName.toLowerCase());
      const file = `${OUT}${LABEL}-${THEME}-sec${String(i).padStart(2, "0")}-${id}-${name}.png`;
      try {
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(120);
        await el.screenshot({ path: file });
        console.log("saved", file);
      } catch (e) {
        console.log("skip", file, String(e).slice(0, 80));
      }
      i++;
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}
