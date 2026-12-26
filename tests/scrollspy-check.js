// Checks that the nav highlights "Contact" when the page is scrolled to the bottom,
// on common and tall screen sizes.
//
// Run:
//   npm install --no-save playwright
//   npx playwright install chromium
//   node tests/scrollspy-check.js
const path = require("path");
const { chromium } = require("playwright");

const VIEWPORTS = [
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [1920, 1200],
  [2560, 1440],
];

(async () => {
  const file = "file://" + path.resolve(__dirname, "..", "index.html");
  const browser = await chromium.launch();
  let failed = 0;
  for (const [width, height] of VIEWPORTS) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    // keep the check offline and fast
    await page.route(/api\.github\.com|fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
    await page.goto(file);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(200);
    const active = await page.$$eval("nav.links a.active", (as) => as.map((a) => a.textContent.trim()));
    const ok = active.length === 1 && active[0] === "Contact";
    if (!ok) failed++;
    console.log(`${ok ? "PASS" : "FAIL"} ${width}x${height} active=${JSON.stringify(active)}`);
    await page.close();
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
