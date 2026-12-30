const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "msedge" });
  try {
    const base = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3100";
    const p = await browser.newPage();
    p.setDefaultTimeout(12000);
    for (const width of [1360, 390]) {
      await p.setViewportSize({ width, height: 860 });
      await p.emulateMedia({
        reducedMotion: width === 390 ? "reduce" : "no-preference",
      });
      await p.goto(base + "/introduction/", { waitUntil: "networkidle" });
      assert.ok(
        await p
          .locator(".portrait .photo")
          .evaluate((img) => img.naturalWidth > 0),
      );
      await p.screenshot({ path: "test-results/profile" + width + ".jpg" });
      await p.goto(base + "/#contact", { waitUntil: "networkidle" });
      assert.ok(await p.locator("img[src$='avatar.webp']").count());
      assert.equal(await p.locator("img.photo").count(), 0);
      const form = p.locator(".inquiry");
      await form.locator("button[type=submit]").click();
      assert.equal(await form.locator("a").count(), 0);
      await form.locator("[name=name]").fill("Test Visitor");
      await form.locator("[name=email]").fill("test+demo@example.org");
      await form.locator("select").selectOption({ label: "Research inquiry" });
      await form.locator("textarea").fill("Research & ML? #1");
      await form.locator("button[type=submit]").click();
      const link = new URL(await form.locator("a").getAttribute("href"));
      assert.equal(link.protocol, "mailto:");
      assert.equal(
        link.searchParams.get("subject"),
        "Research inquiry from Test Visitor",
      );
      assert.ok(link.searchParams.get("body").includes("Research & ML? #1"));
      assert.ok(
        link.searchParams.get("body").includes("test+demo@example.org"),
      );
      assert.equal(
        await form
          .locator(".pulse path")
          .first()
          .evaluate((el) => getComputedStyle(el).animationName),
        width === 390 ? "none" : "transmit",
      );
      await p.screenshot({ path: "test-results/contact" + width + ".jpg" });
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await form.locator("textarea").fill("Edited");
      assert.equal(await form.locator("a").count(), 0);
      console.log(
        width,
        "profile, avatar, validation, draft, animation and editing passed",
      );
    }
  } finally {
    await browser.close();
  }
})();
