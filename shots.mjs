import { chromium } from "playwright";
import fs from "fs";

const base = process.env.BASE || "http://localhost:3000";
const out = process.env.OUT || "/home/sandbox/dz/shots";
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const errors = [];

async function shot(url, name, viewport, opts = {}) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`${name}: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`${name}: pageerror ${e.message}`));
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(opts.wait ?? 7200);
  if (opts.anchor) {
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
    }, opts.anchor);
    await page.waitForTimeout(1400);
  }
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: !!opts.full });
  const metrics = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
    h: document.documentElement.scrollHeight,
    dir: document.documentElement.dir,
    lang: document.documentElement.lang,
  }));
  await ctx.close();
  return metrics;
}

const desk = { width: 1440, height: 1000 };
const mob = { width: 390, height: 844 };

const results = {};
results.hero_1440 = await shot(`${base}/`, "hero_1440", desk);
results.hero_390 = await shot(`${base}/`, "hero_390", mob);
if (process.env.SECTIONS) {
  for (const id of ["about", "services", "cases", "videos", "team", "technology", "guide", "international", "reviews", "gallery", "faq", "contact"]) {
    results[`${id}_1440`] = await shot(`${base}/`, `sec_${id}_1440`, desk, { anchor: `#${id}`, wait: 1200 });
    results[`${id}_390`] = await shot(`${base}/`, `sec_${id}_390`, mob, { anchor: `#${id}`, wait: 1200 });
  }
}
if (process.env.FULL) {
  results.full_1440 = await shot(`${base}/`, "full_1440", desk, { full: true, wait: 2500 });
  results.en_1440 = await shot(`${base}/en`, "en_1440", desk);
}

fs.writeFileSync(`${out}/metrics.json`, JSON.stringify(results, null, 1));
fs.writeFileSync(`${out}/errors.txt`, errors.join("\n"));
console.log(JSON.stringify(results, null, 1));
console.log("ERRORS:", errors.length ? errors.join("\n") : "none");
await browser.close();
