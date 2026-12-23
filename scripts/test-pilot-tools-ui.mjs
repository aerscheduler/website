// Run against a built site with PILOT_SITE_URL or Next's default local port.
// Public pages only. No account, real logbook or production writes.
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const tools = JSON.parse(readFileSync("src/lib/pilot-tools.json", "utf8"));
const base = process.env.PILOT_SITE_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch();
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      acceptDownloads: true,
    });
    page.setDefaultTimeout(8000);
    const issues = [];
    page.on("pageerror", (e) => issues.push(e.message));
    page.on("request", (r) => {
      if ((r.url() + (r.postData() || "")).includes("PRIVATE42"))
        issues.push("file data in request");
    });
    await page.addInitScript(() => {
      window.messages = [];
      window.addEventListener("message", (e) => {
        if (e.origin === "null") window.messages.push(e.data);
      });
    });
    for (const tool of tools) {
      const link = "/resources/" + tool.slug;
      const res = await page.goto(base + link, {
        waitUntil: "domcontentloaded",
      });
      assert.equal(res.status(), 200, link);
      assert.equal(await page.locator("h1").count(), 1);
      assert.ok(
        (
          await page.locator("link[rel=canonical]").getAttribute("href")
        ).endsWith(link),
      );
      assert.ok(await page.locator('a[href*="signup?src=logbook"]').count());
      const el = page.frameLocator("iframe[title='" + tool.label + "']");
      const click = (name) =>
        el.getByRole("button", { name, exact: true }).click();
      const see = (text) =>
        el.getByText(text, { exact: true }).first().waitFor();
      if (tool.mode === "time") {
        await el.locator("textarea").fill("1:30\n0:45\n2.2");
        await click("Add flight times");
        await see("4:27");
        await el.locator("textarea").fill("1:99");
        await click("Add flight times");
        await el.getByRole("alert").waitFor();
        await click("Clear");
      } else if (tool.mode === "night") {
        for (const [i, date] of [
          "2026-03-08T23:30",
          "2026-03-09T01:00",
          "2026-03-09T00:15",
          "2026-03-09T10:00",
        ].entries())
          await el.locator("input").nth(i).fill(date);
        await click("Calculate night time");
        await see("0:45");
      } else if (tool.mode === "paper") {
        const dl = page.waitForEvent("download");
        await click("Blank CSV");
        assert.match(
          readFileSync(await (await dl).path(), "utf8"),
          /^Date,Aircraft/,
        );
        await click("Print or save PDF");
      } else {
        assert.equal(await el.locator('input[type="file"]').isVisible(), false);
        await click("Try sample flights");
        await see("4.2");
        await see("AMEL");
        if (tool.mode === "progress") {
          await el.locator("select").selectOption("soloTenths");
          await see("1.4 of 100.0 hours · 98.6 remaining");
        }
        if (tool.mode === "currency") {
          await el.locator("input[type=date]").fill("2025-05-20");
          await see("1 takeoff · 1 full stop");
        }
        if (tool.mode === "converter") {
          const dl = page.waitForEvent("download");
          await click("Download ForeFlight CSV");
          assert.match(
            readFileSync(await (await dl).path(), "utf8"),
            /Flights Table/,
          );
        }
        await click("Clear and start over");
        const select = (text) =>
          el.locator("input[type=file]").setInputFiles({
            name: "PRIVATE42.csv",
            mimeType: "text/csv",
            buffer: Buffer.from(text),
          });
        if (tool.mode === "analyzer") {
          await el.locator(".drop").evaluate((node) => {
            const files = new DataTransfer();
            for (const n of [1, 2])
              files.items.add(
                new File(["Date,Total\n2025-01-01," + n], n + ".csv"),
              );
            node.dispatchEvent(
              new DragEvent("drop", {
                dataTransfer: files,
                bubbles: true,
                cancelable: true,
              }),
            );
          });
          await see("Choose one logbook file at a time.");
          await select(
            "Date,Aircraft,Class,Total\n" +
              Array.from(
                { length: 10 },
                (_, i) => "2025-01-01,N" + i + ",ASEL,1",
              ).join("\n"),
          );
          await see("Show all aircraft");
          assert.equal(await el.locator(".aircraft:visible").count(), 8);
          await page.emulateMedia({ media: "print" });
          assert.equal(await el.locator(".aircraft:visible").count(), 10);
          await page.emulateMedia({ media: "screen" });
          await click("Clear and start over");
        }
        await select("bad");
        await el.getByRole("alert").waitFor();
        await select(
          "Date,Aircraft,Class,Total\n2025-01-03,PRIVATE42,ASEL,1.2\n2025-01-03,PRIVATE42,ASEL,1.5",
        );
        await see("2.7");
        await see("PRIVATE42");
        await el
          .getByText(/possible duplicate/)
          .first()
          .waitFor();
        await click("Clear and start over");
        await see("Choose a file");
        assert.equal(await el.getByText(/PRIVATE42/).count(), 0);
      }
      await page.waitForFunction(() => window.messages.some((m) => m.event));
      const messages = await page.evaluate(() => window.messages);
      assert.ok(!JSON.stringify(messages).includes("PRIVATE42"));
      assert.ok(messages.some((m) => m.event));
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      assert.ok(
        await el
          .locator("body")
          .evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
        tool.mode,
      );
      console.log(width, tool.mode, "pass");
    }
    assert.deepEqual(issues, []);
    await page.close();
  }
} finally {
  await browser.close();
}
