import { chromium } from "playwright";
import fs from "fs";

const base = process.env.BASE || "http://localhost:3000";
const out = process.env.OUT || "/home/sandbox/dz/shots";
fs.mkdirSync(out, { recursive: true });

const ids = (process.env.IDS || "about,philosophy,services,cases,videos,team,technology,guide,international,reviews,gallery,faq,contact").split(",");
const widths = (process.env.WIDTHS || "1440,390").split(",").map(Number);

const browser = await chromium.launch();
const errors = [];
const metrics = {};

for (const width of widths) {
  const ctx = await browser.newContext({ viewport: { width, height: width > 800 ? 900 : 844 } });
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`${width}: ${m.text().slice(0, 300)}`);
  });
  page.on("pageerror", (e) => errors.push(`${width}: pageerror ${e.message.slice(0, 300)}`));
  await page.goto(`${base}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(6000);
  metrics[`w${width}`] = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
    h: document.documentElement.scrollHeight,
  }));
  for (const id of ids) {
    const found = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return false;
      el.scrollIntoView({ behavior: "instant", block: "start" });
      return true;
    }, `#${id}`);
    if (!found) continue;
    await page.waitForTimeout(1100);
    await page.screenshot({ path: `${out}/s_${id}_${width}.png` });
  }
  await ctx.close();
}

fs.writeFileSync(`${out}/errors.txt`, errors.join("\n"));
console.log(JSON.stringify(metrics));
console.log("ERRORS:", errors.length ? errors.slice(0, 8).join("\n") : "none");
await browser.close();
