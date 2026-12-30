const { chromium } = require("playwright-core");
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(12000);
    page.setDefaultNavigationTimeout(30000);
    page.on("pageerror", (e) => {
      throw e;
    });
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto("http://127.0.0.1:3100/", { waitUntil: "networkidle" });
      await page.getByLabel("Pause greetings").waitFor({ timeout: 10000 });
      await page.waitForTimeout(1350);
      await page.screenshot({ path: "test-results/home" + width + ".png" });
      await page.getByLabel("Pause greetings").click();
      await page.getByLabel(/Next greeting/).click();
      await page.getByLabel("Play greetings").click();
      await page.getByLabel("Ask Santosh AI (SRD)").click();
      async function ask(question, match) {
        await page.getByLabel("Ask SRD", { exact: true }).fill(question);
        await page.getByLabel("Send question").click();
        await page
          .locator(".response p")
          .filter({ hasText: match })
          .last()
          .waitFor();
      }
      await ask(
        "What does S.R.D. stand for?",
        /Source to Reach the Destination/,
      );
      await ask("Explain campus surveilance", /OpenCV/);
      await ask("What tools did he use?", /Python, TensorFlow and OpenCV/);
      await ask("How was it trained?", /ImageNet/);
      await page.screenshot({ path: "test-results/chat" + width + ".png" });
      await page.keyboard.press("Escape");
      await page.getByLabel("Ask Santosh AI (SRD)").click();
      await ask("What about privacy?", /false alarms/);
      await ask("Was it deployed?", /was deployed locally/);
      await ask("Is there a public demo?", /demo private/);
      await ask("What did the alerts identify?", /correct incident location/);
      await ask("Show me the paper", /CEUR-WS/);
      await page.locator('.response a[href*="Paper12"]').last().waitFor();
      await ask(
        "Explain pediatric stroke detection",
        /extreme learning machine/,
      );
      await ask("What were the results?", /above 96%.*Random Forest/);
      await ask("What was the dataset size?", /patient-level train/);
      await ask("Read the paper", /ICKECS/);
      await page.locator('.response a[href*="10617161"]').waitFor();
      await ask(
        "CordonPlane tech stack",
        /FastAPI, PostgreSQL, Redis and Docker/,
      );
      await ask("How does it manage budgets?", /atomic Lua/);
      await ask("Is it deployed on AWS?", /provisioning is unverified/);
      await page.getByRole("button", { name: "New chat" }).click();
      if (await page.locator(".history article").count())
        throw Error("Chat reset failed");
      await page.getByLabel("Ask SRD").fill("What is ResearchForge?");
      await page.getByLabel("Send question").click();
      await page.locator('.history a[href*="researchforge"]').waitFor();
      await page.getByRole("button", { name: "Certifications" }).click();
      await page
        .locator(".history")
        .getByText(/DP-800/)
        .waitFor();
      await page.keyboard.press("Escape");
      await page.keyboard.press("Control+k");
      await page.getByRole("button", { name: "Night" }).click();
      await page.getByRole("button", { name: "Day" }).click();
      await page.getByRole("button", { name: "ଓଡ଼ିଆ" }).click();
      await page.locator(".intro [lang=or]").first().waitFor();
      await page.getByRole("button", { name: "English", exact: true }).click();
      await page.getByRole("button", { name: "AI transparency off" }).click();
      await page.locator(".explain").first().waitFor();
      await page.getByRole("button", { name: "AI transparency on" }).click();
      await page.getByRole("button", { name: "Play ambience" }).click();
      await page.getByRole("button", { name: "Stop music" }).click();
      await page.keyboard.press("Escape");
      await page.getByRole("button", { name: "Listen" }).click();
      await page.waitForTimeout(300);
      console.log(
        "Narration",
        await page.locator(".voice").first().innerText(),
      );
      await page
        .getByRole("button", { name: "Publications", exact: true })
        .click();
      if ((await page.locator(".work").count()) !== 2)
        throw Error("Publication filter");
      await page
        .locator(".galleryHead")
        .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      await page.waitForTimeout(650);
      await page.screenshot({ path: "test-results/gallery" + width + ".png" });
      await page.getByRole("button", { name: "All", exact: true }).click();
      if ((await page.locator(".work").count()) !== 6)
        throw Error("All projects");
      const preview = page.locator("#projectPreview");
      const checkPreview = async (title) =>
        preview.getByRole("heading", { name: title, exact: true }).waitFor();
      await checkPreview("CordonPlane");
      await page
        .locator(".galleryHead")
        .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      await page.waitForTimeout(560);
      if (
        (await preview.locator("img").count()) !== 5 ||
        (await preview.evaluate((el) =>
          Array.from(el.querySelectorAll("img")).some((i) => !i.naturalWidth),
        ))
      )
        throw Error("Check project logos");
      await page.screenshot({ path: "test-results/compact" + width + ".png" });
      if (width > 800) {
        await page.locator(".work").nth(1).hover();
        await checkPreview("ResearchForge");
        await page.locator(".work").nth(1).press("ArrowDown");
        await checkPreview("Campus Surveillance");
      } else {
        await page.getByLabel("Next project").click();
        await checkPreview("ResearchForge");
        await preview.dispatchEvent("touchstart", {
          touches: [{ identifier: 0, clientX: 250, clientY: 170 }],
        });
        await preview.dispatchEvent("touchend", {
          changedTouches: [{ identifier: 0, clientX: 60, clientY: 170 }],
        });
        await checkPreview("Campus Surveillance");
      }
      if (
        (await page.evaluate(() => document.documentElement.scrollWidth)) >
        width
      )
        throw Error("Gallery overflow");
      for (const path of [
        "/introduction/",
        "/research/",
        "/recruiter/",
        "/studio/",
        "/notebook/",
        "/projects/cordonplane/",
        "/projects/smart-expense-tracker/",
        "/lab/",
        "/projects/researchforge/",
        "/projects/campus-surveillance/",
        "/projects/disease-prediction/",
        "/projects/pediatric-stroke/",
      ]) {
        const res = await page.goto("http://127.0.0.1:3100" + path);
        if (
          !res.ok() ||
          (await page.evaluate(() => document.documentElement.scrollWidth)) >
            width
        )
          throw Error(path);
        await page.waitForTimeout(650);
        if (
          await page.evaluate(() =>
            Array.from(document.images).some((img) => !img.naturalWidth),
          )
        )
          throw Error("Missing image " + path);
        if (["/lab/", "/introduction/"].includes(path))
          await page.screenshot({
            path: "test-results/" + path.split("/")[1] + width + ".png",
          });
        console.log(width, path, res.status());
        if (path === "/projects/pediatric-stroke/") {
          await page.getByText("ELM + CNN + GAN", { exact: true }).waitFor();
          await page.locator(".studyResults summary").click();
          await page.getByText("85–87%", { exact: true }).waitFor();
          if (await page.locator('a[href$=".pdf"]').count())
            throw Error("Unexpected direct PDF link");
          await page
            .locator(".studyResults")
            .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
          await page.screenshot({
            path: "test-results/stroke" + width + ".png",
          });
        }
        if (path === "/projects/campus-surveillance/") {
          await page.getByText("OpenCV", { exact: true }).waitFor();
          await page.getByText(/transfer learning from ImageNet/).waitFor();
        }
        if (path === "/projects/cordonplane/") {
          await page.locator(".stackDetails summary").last().click();
          await page
            .getByText(/Live production provisioning is unverified/)
            .waitFor();
        }
        if (path === "/studio/") {
          await page.getByText("RAG pipeline").click();
          await page.getByText("Index", { exact: false }).first().click();
        }
        if (path === "/lab/") {
          await page.getByLabel("Pause animation").click({ timeout: 5000 });
          await page.getByLabel("Next sculpture").click();
          await page.getByLabel("Play animation").click();
          await page.getByRole("button", { name: "Vision" }).click();
          await page.locator("summary").first().click();
          await page
            .getByText("Image classifier", { exact: true })
            .first()
            .click();
          await page
            .getByLabel("Choose image")
            .setInputFiles("public/avatar.webp");
          await page.getByText(/mean brightness/).waitFor();
          await page
            .getByText("RAG simulator", { exact: true })
            .first()
            .click();
          await page.getByLabel("Search question").fill("security policy");
          await page.getByText(/CordonPlane checks permissions/).waitFor();
          await page
            .getByText("Query / Vision", { exact: false })
            .waitFor({ timeout: 3000 });
        }
      }
    }
  } finally {
    await browser.close();
  }
})();
