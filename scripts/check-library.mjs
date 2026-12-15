// Optional browser validation. Playwright is a QA dependency only.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)(
  process.env.PLAYWRIGHT_PATH || "playwright",
);
const base = process.argv[2] || "http://127.0.0.1:5197/";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || undefined,
  args: ["--disable-quic", "--no-proxy-server"],
});
const errors = [];
async function checkPage(p) {
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(base);
  await p.waitForSelector(".book");
  assert.equal(await p.locator(".book").count(), 10);
  assert.equal(
    await p.locator("html").evaluate((el) => getComputedStyle(el).colorScheme),
    "dark",
  );
}
const widthOK = async (p) =>
  assert.ok(
    await p.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  );
const frame = async (p, name) =>
  p.screenshot({ path: ".preview/" + name + ".png" });
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 940 } });
  await checkPage(p);
  await frame(p, "library");
  await p.fill("#search", "PR-PAPER-000011");
  assert.equal(await p.locator(".book").count(), 1);
  await p.fill("#search", "kwon kv");
  await p.click(".mark");
  await p.click(".book h2 a");
  await p.waitForSelector("#note");
  assert.equal(new URL(p.url()).hash, "#paper/PR-PAPER-000002");
  assert.equal(await p.inputValue("#progress"), "");
  await p.fill("#note", "Test only <draft> 中文");
  await p.selectOption("#progress", "Full-text Reviewed");
  await p.reload();
  await p.waitForSelector("#note");
  assert.equal(await p.inputValue("#note"), "Test only <draft> 中文");
  assert.equal(await p.inputValue("#progress"), "Full-text Reviewed");
  await frame(p, "reader");

  const download = p.waitForEvent("download");
  await p.click("#export");
  assert.equal((await download).suggestedFilename(), "PR-PAPER-000002.md");
  await p.click('article a[href="#review/LR001"]');
  await p.waitForSelector(".essay");
  assert.equal(await p.locator(".book").count(), 5);
  await p.click('a[href="#paper/PR-PAPER-000002"]');
  await p.waitForSelector("#note");
  assert.equal(await p.locator(".mark").getAttribute("aria-pressed"), "true");
  await p.click('nav a[href="#featured"]');
  await p.click('a[href="#all"]');
  await p.click(".filter");
  await p.selectOption("#status", "Full-text Reviewed");
  assert.equal(await p.locator(".book").count(), 1);
  await p.selectOption("#status", "Collected");
  await p.selectOption("#track", "08");
  await p.selectOption("#sort", "year");
  const years = await p
    .locator(".byline")
    .evaluateAll((nodes) =>
      nodes.map((el) => Number(el.textContent.slice(-4))),
    );
  assert.ok(years.length > 1 && years.every((y, i) => !i || y <= years[i - 1]));
  await p.selectOption("#sort", "first");
  await p.click('[data-mode="list"]');
  await p.waitForSelector(".compact");
  await p.click("#theme");
  await frame(p, "light");
  await p.click('nav a[href="#reviews"]');
  await p.click('a[href="#review/LR002"]');
  await p.waitForSelector(".essay");
  assert.equal(await p.locator(".book").count(), 5);
  await p.click('nav a[href="#topics"]');
  await p.click('a[href="#topics/KV%20Cache"]');
  await p.waitForSelector(".book");
  await p.click('nav a[href="#years"]');
  await p.click('a[href="#years/2024"]');
  await p.waitForSelector(".book");
  assert.ok(
    (await p.locator(".byline").allTextContents()).every((t) =>
      t.endsWith("2024"),
    ),
  );
  await p.click('nav a[href="#saved"]');
  await p.waitForSelector(".book");
  assert.equal(await p.locator(".book").count(), 1);
  await p.reload();
  await p.waitForSelector(".book");
  assert.equal(
    await p.locator("html").evaluate((el) => getComputedStyle(el).colorScheme),
    "light",
  );
  console.log(
    "Desktop: featured, full corpus, search, filters, sort, reviews, local state, export and light theme OK",
  );
  for (const width of [390, 320]) {
    const m = await browser.newPage({
      isMobile: true,
      hasTouch: true,
      viewport: { width, height: 844 },
    });
    await checkPage(m);
    await widthOK(m);
    await frame(m, "phone-" + width);
    await m.tap("#menu");
    await m.tap('nav [href="#track/04"]');
    await m.waitForSelector("#results");
    await m.tap(".filter");
    await m.selectOption("#topic", "KV Cache");
    await widthOK(m);
    await m.tap('a[href="#paper/PR-PAPER-000002"]');
    await m.waitForSelector("#note");
    await widthOK(m);
    await frame(m, "phone-reader-" + width);
    assert.equal(await m.inputValue("#note"), "");
    await m.close();
    console.log(
      "Touch " + width + "px: navigation, topic, reader, isolation OK",
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
