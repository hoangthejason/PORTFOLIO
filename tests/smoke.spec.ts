import { mkdir } from "node:fs/promises";
import path from "node:path";
import { expect, test } from "@playwright/test";

const articleSlug =
  "understanding-viterbi-decoding-in-linear-chain-crfs";

test("homepage loads and primary navigation works", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /I build intelligent systems/i,
    }),
  ).toBeVisible();
  await expect(page.getByRole("img", { name: /representation flow/i })).toBeVisible();
  await expect(
    page.getByRole("link", {
      name: /Practical Error Analysis for Biomedical Named Entity Recognition/i,
    }),
  ).toContainText("Jul 22, 2026");

  await page.getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: /Notes/i })
    .click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Ideas become clearer",
  );
});

test("theme preference toggles and persists", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".site-header")).toHaveAttribute("data-client-ready", "true");
  const initialTheme = await page.locator("html").getAttribute("data-theme");
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  const nextTheme = initialTheme === "dark" ? "light" : "dark";
  await expect(page.locator("html")).toHaveAttribute("data-theme", nextTheme);

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", nextTheme);
});

test("blog index filters and article renders math and code", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.locator(".blog-explorer")).toHaveAttribute("data-client-ready", "true");
  await expect(page.getByText("4 articles", { exact: false })).toBeVisible();

  const search = page.getByRole("searchbox", { name: /Search the notebook/i });
  await search.pressSequentially("Viterbi");
  await expect(page.getByText("1 article", { exact: false })).toBeVisible();

  await page.goto(`/blog/${articleSlug}`);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Understanding Viterbi Decoding in Linear-Chain CRFs",
    }),
  ).toBeVisible();
  await expect(page.locator(".katex").first()).toBeVisible();
  await expect(page.locator("pre code").first()).toBeVisible();
  await expect(page.getByRole("button", { name: /Copy code/i }).first()).toBeVisible();
});

test("project page and lab visualizer work", async ({ page }) => {
  await page.goto("/projects/clinical-entity-recognition-linking");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /Clinical Entity Recognition and Linking Pipeline/i,
    }),
  ).toBeVisible();
  await expect(page.getByText(/Placeholder/i).first()).toBeVisible();

  await page.goto("/lab");
  await expect(page.getByRole("heading", { level: 2, name: "Viterbi decoder" })).toBeVisible();
  await expect(page.getByText("Step 0 / 4")).toBeVisible();
  await page.getByRole("button", { name: /Next/i }).click();
  await expect(page.getByText("Step 1 / 4")).toBeVisible();
  await expect(page.getByText("Initialize", { exact: true }).first()).toBeVisible();
});

test("mobile navigation and horizontal containment", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".site-header")).toHaveAttribute("data-client-ready", "true");

  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.click();
  await expect(page.getByRole("button", { name: "Close navigation" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );

  const dimensions = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 1);
});

test("capture required responsive screenshots", async ({ page }) => {
  const output = path.join(process.cwd(), "artifacts", "screenshots");
  await mkdir(output, { recursive: true });

  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 1024, height: 900 },
    { width: 768, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await page.screenshot({
      path: path.join(output, `home-${viewport.width}x${viewport.height}.png`),
      fullPage: true,
    });
  }
});
