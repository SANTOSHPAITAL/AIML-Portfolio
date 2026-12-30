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
      const speak = synth.speak.bind(synth);
      synth.speak = (u) => {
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
    const url = "http://127.0.0.1:3100";
    await page.goto(url, { waitUntil: "networkidle" });
    await page.getByLabel("Explore and settings").click();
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
  } finally {
    await browser.close();
  }
})();
