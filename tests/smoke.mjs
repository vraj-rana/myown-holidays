import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const BASE_URL = process.env.SMOKE_URL || "http://localhost:3000";
const sitemapPath = path.resolve(".output/public/sitemap.xml");

if (!fs.existsSync(sitemapPath)) {
  throw new Error(`Missing ${sitemapPath}. Run "npm run build" first.`);
}

const xml = fs.readFileSync(sitemapPath, "utf8");
const routes = Array.from(xml.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)).map(
  (m) => m[1] || "/",
);

if (routes.length === 0) {
  throw new Error("No routes found in sitemap.xml");
}

const browser = await chromium
  .launch({ channel: "chrome", headless: true })
  .catch(() => chromium.launch({ headless: true }));
const failures = [];

try {
  const context = await browser.newContext();
  const page = await context.newPage();

  for (const route of routes) {
    const errors = [];
    const onConsole = (msg) => {
      if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
    };
    const onPageError = (err) => {
      errors.push(`pageerror: ${err.message}`);
    };
    const onResponse = (res) => {
      if (res.status() >= 400 && !res.url().includes("favicon.ico")) {
        errors.push(`HTTP ${res.status()}: ${res.url()}`);
      }
    };

    page.on("console", onConsole);
    page.on("pageerror", onPageError);
    page.on("response", onResponse);

    await page.goto(`${BASE_URL}${route}`, { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.waitForTimeout(150);

    page.off("console", onConsole);
    page.off("pageerror", onPageError);
    page.off("response", onResponse);

    if (errors.length > 0) {
      failures.push({ route, errors });
    }
  }
} finally {
  await browser.close();
}

if (failures.length > 0) {
  console.error("Smoke test failures:", JSON.stringify(failures, null, 2));
  process.exit(1);
}

console.log(`Smoke test passed for ${routes.length} routes.`);
