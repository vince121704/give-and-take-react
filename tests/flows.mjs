import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.BROWSER_EXECUTABLE || undefined,
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://127.0.0.1:5173");
await page
  .getByRole("heading", { name: "Find a peer tutor at APC." })
  .waitFor();

await page.getByRole("button", { name: "Find a Tutor", exact: true }).click();
await page.getByPlaceholder("Try Programming or Ana").fill("Programming");
assert.equal(await page.locator("article").count(), 1);
await page
  .getByLabel("School / department")
  .selectOption("School of Engineering");
await page
  .getByRole("heading", { name: "No tutors match these filters" })
  .waitFor();
await page.getByRole("button", { name: "Clear filters" }).click();
assert.equal(await page.locator("article").count(), 3);
await page.getByRole("button", { name: "Save Ana Reyes", exact: true }).click();
await page.getByRole("link", { name: "Saved Tutors (1)" }).click();
assert.equal(await page.locator("article").count(), 1);
await page.reload();
assert.equal(await page.locator("article").count(), 1);
await page.getByRole("button", { name: "View profile & book" }).click();
await page.getByRole("button", { name: "Request session" }).click();
await page.getByRole("alert").waitFor();
await page.getByLabel("Your name").fill("Test Student");
await page.getByLabel("Email address").fill("student@example.com");
await page.locator("select[name=subject]").selectOption("Mathematics");
await page.getByLabel("Date", { exact: true }).fill("2027-12-10");
await page.getByLabel("Time", { exact: true }).fill("15:00");
await page.getByRole("button", { name: "Request session" }).click();
await page
  .getByRole("heading", { name: "Mathematics with Ana Reyes" })
  .waitFor();
await page.getByRole("button", { name: "Cancel request" }).click();
await page.reload();
await page.getByText("Cancelled", { exact: true }).waitFor();
await page.setViewportSize({ width: 390, height: 844 });
await page.getByRole("button", { name: "Menu", exact: true }).click();
await page.getByRole("link", { name: "Home", exact: true }).click();

assert.equal(
  await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  true,
);
assert.equal(
  await page
    .getByRole("link", { name: "Find Tutors", exact: true })
    .isVisible(),
  false,
);
assert.deepEqual(errors, []);
console.log(
  "PASS: search, department filters, empty state, saved tutor persistence, controlled form validation, booking, cancellation persistence, mobile navigation, no overflow, no browser errors.",
);
await browser.close();
