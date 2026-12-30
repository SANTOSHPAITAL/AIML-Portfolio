const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "msedge" });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    const base = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3100";
    for (const width of [1360, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(base + "/", { waitUntil: "networkidle" });
      const links = await page
        .locator(".issuerRow a")
        .evaluateAll((nodes) =>
          nodes.map((a) => [a.hash, a.querySelector("img").alt]),
        );
      assert.equal(links.length, 4);
      for (const [selector, count] of [
        [".certStrip", 4],
        [".credentialTiles", 6],
      ]) {
        if (count === 6) {
          await page.locator(".certHeading").click();
          await page.waitForURL("**/introduction/#credentials");
          await page.waitForLoadState("networkidle");
          for (const [hash, issuer] of links)
            assert.equal(
              await page.locator(hash + " img").getAttribute("alt"),
              issuer,
            );
        }
        const section = page.locator(selector);
        assert.equal(await section.locator("img").count(), count);
        assert.ok(
          await section
            .locator("img")
            .evaluateAll((imgs) =>
              imgs.every(
                (img) =>
                  img.naturalWidth > 0 &&
                  img.getBoundingClientRect().right <= innerWidth,
              ),
            ),
        );
        await section.screenshot({
          path: "test-results/credentials-" + count + "-" + width + ".png",
        });
        console.log(width, selector, count, "logos loaded");
      }
    }
  } finally {
    await browser.close();
  }
})();
