// Checks that the churn recall shown on the project card and the one printed by
// the terminal "projects" command are the same number, so they cannot drift apart.
// The number itself should match the results table in the customer-churn-prediction README.
//
// Run:
//   npm install --no-save playwright
//   npx playwright install chromium
//   node tests/churn-metric-check.js
const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const file = "file://" + path.resolve(__dirname, "..", "index.html");
  const browser = await chromium.launch();
  const page = await browser.newPage({ reducedMotion: "reduce" });
  // keep the check offline and fast
  await page.route(/api\.github\.com|fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  await page.goto(file);

  // with reduced motion the counters show their final value right away
  const card = await page.$$eval("#projects li", (lis) => {
    const li = lis.find((l) => /recall on churners/.test(l.textContent));
    if (!li) return null;
    const counters = li.querySelectorAll(".counter");
    return counters[counters.length - 1].textContent.trim(); // last counter is the recall
  });

  await page.fill("#termInput", "projects");
  await page.press("#termInput", "Enter");
  const term = await page.$eval("#terminal", (t) => {
    const m = t.textContent.match(/(\d+)% churn recall/);
    return m ? m[1] + "%" : null;
  });

  await browser.close();
  const ok = card !== null && card === term;
  console.log(`${ok ? "PASS" : "FAIL"} card=${card} terminal=${term}`);
  process.exit(ok ? 0 : 1);
})();
