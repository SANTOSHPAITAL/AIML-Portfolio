const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "msedge" });
  try {
    const base = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3100";
    const p = await browser.newPage();
    p.setDefaultTimeout(12000);
    let calls = 0,
      accept = false;
    await p.route("https://formsubmit.co/**", (route) => {
      const payload = route.request().postDataJSON();
      assert.equal(payload.email, "test+demo@example.org");
      assert.equal(payload.message, "Research & ML? #1");
      calls++;
      return route.fulfill({
        json: { success: String(accept) },
        headers: { "Access-Control-Allow-Origin": "*" },
      });
    });
    await p.addInitScript(() => {
      window.open = (url) => {
        window.compose = url;
      };
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (t) => {
            window.saved = t;
          },
        },
      });
    });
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
      assert.ok(
        await p.evaluate(() =>
          getComputedStyle(document.body, "::before").backgroundImage.includes(
            "mark.",
          ),
        ),
      );
      const direct = await form.getByText("Send message").count();
      accept = false;
      calls = 0;
      await form.locator("button[type=submit]").click();
      assert.equal(await form.locator("a").count(), 0);
      await form.locator("[name=name]").fill("Test Visitor");
      await form.locator("[name=email]").fill("test+demo@example.org");
      await form.locator("select").selectOption({ label: "Research inquiry" });
      await form.locator("textarea").fill("Research & ML? #1");
      await form.locator("button[type=submit]").click();
      if (direct) {
        await form.getByText(/couldn’t confirm/).waitFor();
        assert.equal(calls, 1);
        assert.equal(await form.locator(".receipt").count(), 0);
        assert.equal(
          await form.locator("textarea").inputValue(),
          "Research & ML? #1",
        );
        await form.getByText("Copy message").click();
        assert.ok(
          await p.evaluate(() => window.saved.includes("Research & ML? #1")),
        );
        await form.getByText("open it in Gmail").click();
      }
      const link = new URL(await p.evaluate(() => window.compose));
      assert.equal(link.hostname, "mail.google.com");
      assert.equal(
        link.searchParams.get("su"),
        "Research inquiry from Test Visitor",
      );
      assert.ok(link.searchParams.get("body").includes("Research & ML? #1"));
      if (direct) {
        accept = true;
        await form.locator("button[type=submit]").click();
        await form.getByText(/accepted for delivery/).waitFor();
        assert.equal(calls, 2);
        await form.getByText("Thank you, Test!").waitFor();
        assert.match(await form.locator("blockquote").innerText(), /listening/);
        await p.waitForTimeout(720);
      }
      assert.equal(
        await form
          .locator(".network .spark")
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
      if (direct) await form.getByText("Write another message").click();
      await form.locator("textarea").fill("Edited");
      assert.equal(await form.locator("a").count(), 0);
      console.log(
        width,
        "profile, avatar, validation, contact flow, watermark, animation and editing passed",
      );
    }
  } finally {
    await browser.close();
  }
})();
