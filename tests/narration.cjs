const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "msedge" });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(12000);
    await page.addInitScript(() => {
      const synth = window.speechSynthesis;
      window.events = [];
      window.requests = [];
      const speak = synth.speak.bind(synth);
      synth.speak = (u) => {
        window.requests.push({ lang: u.lang, voice: u.voice?.name });
        u.addEventListener("start", () =>
          events.push({
            voice: u.voice?.name,
            lang: u.lang,
            line: u.text,
            rate: u.rate,
          }),
        );
        u.addEventListener("end", () => {
          if (window.stopInPause) document.querySelector(".voice")?.click();
        });
        speak(u);
      };
    });
    const url = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3100";
    await page.goto(url, { waitUntil: "networkidle" });
    await page.getByLabel("Explore and settings").click();
    const accents = page.getByRole("group", { name: "English accent" });
    assert.equal(
      await accents
        .getByRole("button", { name: "US", exact: true })
        .getAttribute("aria-pressed"),
      "true",
    );
    await page.keyboard.press("Escape");
    await page.locator(".voice").first().click();
    await page.waitForFunction(() => events.length > 0);
    assert.equal(await page.evaluate(() => events[0].lang), "en-US");
    console.log("US English started by default");
    await page.locator(".voice").first().click();
    await page.evaluate(() => {
      window.events = [];
    });
    await page.getByLabel("Explore and settings").click();
    await accents.getByRole("button", { name: "India", exact: true }).click();
    const selected = page.getByRole("button", { name: "Microsoft Ravi" });
    await selected.waitFor();
    assert.equal(await selected.getAttribute("aria-pressed"), "true");
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Listen" }).click();
    await page.waitForFunction(() => events.length >= 2);
    assert.match(await page.evaluate(() => events[0].voice), /Ravi/);
    await page.getByRole("button", { name: "Stop", exact: true }).click();
    console.log("Ravi started and advanced to the next sentence");
    await page.locator(".voice").click();
    await page.evaluate(() => (window.stopInPause = true));
    await page.getByText("Listen", { exact: true }).waitFor();
    await page.waitForTimeout(800);
    assert.equal(await page.evaluate(() => events.length), 3);
    console.log("Stop during the pause cancels the next line");
    await page.getByLabel("Explore and settings").click();
    await page.getByRole("button", { name: "Microsoft Heera" }).click();
    await page.keyboard.press("Escape");
    await page.goto(url + "/introduction/", { waitUntil: "networkidle" });
    await page.locator(".voice").click();
    await page.waitForFunction(() => events.length >= 2);
    assert.match(await page.evaluate(() => events[0].voice), /Heera/);
    console.log("Heera persisted on profile");
    await page.getByLabel("Ask Santosh AI (SRD)").click();
    await page.getByRole("button", { name: "What does SRD mean?" }).click();
    await page.locator(".response .voice").click();
    await page.waitForFunction(() =>
      events.some((e) => e.line.includes("S R D")),
    );
    assert.match(await page.evaluate(() => events.at(-1).voice), /Heera/);
    await page.locator(".response .voice").click();
    console.log("SRD used selected voice and spoke initials");
    await page.setViewportSize({ width: 390, height: 844 });
    for (const [region, lang] of [
      ["US", "en-US"],
      ["UK", "en-GB"],
      ["India", "en-IN"],
    ]) {
      await page.goto(url, { waitUntil: "networkidle" });
      await page.getByLabel("Explore and settings").click();
      const group = page.getByRole("group", { name: "English accent" });
      await group.getByRole("button", { name: region, exact: true }).click();
      const available = await page.evaluate(
        (code) =>
          speechSynthesis
            .getVoices()
            .filter(
              (v) =>
                v.lang.replace("_", "-").toLowerCase() === code.toLowerCase(),
            )
            .map((v) => v.name),
        lang,
      );
      if (!available.length) await page.getByText(/default accent/).waitFor();
      await page.keyboard.press("Escape");
      await page.goto(url + "/introduction/", { waitUntil: "networkidle" });
      await page.locator(".voice").first().click();
      await page.waitForFunction(() => window.requests.length);
      const request = await page.evaluate(() => window.requests[0]);
      assert.equal(request.lang, lang);
      if (available.length) {
        assert.ok(available.includes(request.voice));
        await page.waitForFunction(() => events.length);
        if (region === "India") assert.match(request.voice, /Heera/);
      } else assert.equal(request.voice, undefined);
      console.log(lang, request.voice || "browser fallback requested");
    }
  } finally {
    await browser.close();
  }
})();
