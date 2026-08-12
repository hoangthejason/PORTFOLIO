import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseURL = process.env.QA_BASE_URL ?? "http://127.0.0.1:3000";
const executablePath = process.env.PLAYWRIGHT_EXECUTABLE_PATH;
const output = path.join(process.cwd(), "artifacts", "qa");

const routes = [
  "/",
  "/projects",
  "/projects/clinical-entity-recognition-linking",
  "/projects/pov-video-segmentation-keyframes",
  "/projects/ai-algorithms-learning-lab",
  "/blog",
  "/blog/understanding-viterbi-decoding-in-linear-chain-crfs",
  "/lab",
  "/about",
  "/now",
  "/cv",
  "/rss.xml",
  "/sitemap.xml",
];

const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 900 },
  { width: 1024, height: 900 },
  { width: 1440, height: 1000 },
  { width: 1920, height: 1080 },
];

const routeScreenshots = new Set([
  "/projects",
  "/blog",
  "/lab",
  "/about",
  "/now",
  "/cv",
]);

const darkRouteScreenshots = new Set(["/projects", "/blog", "/lab"]);

await mkdir(output, { recursive: true });

const browser = await chromium.launch({
  executablePath: executablePath || undefined,
  headless: true,
});

const report = {
  baseURL,
  generatedAt: new Date().toISOString(),
  routes: [],
  viewports: [],
  failures: [],
};

try {
  const routePage = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

  for (const route of routes) {
    const consoleErrors = [];
    const pageErrors = [];
    const onConsole = (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    };
    const onPageError = (error) => pageErrors.push(error.message);
    routePage.on("console", onConsole);
    routePage.on("pageerror", onPageError);

    const response = await routePage.goto(`${baseURL}${route}`, {
      waitUntil: "networkidle",
    });
    const contentType = response?.headers()["content-type"] ?? "";
    const isHtml = contentType.includes("text/html");
    if (isHtml) {
      await routePage.evaluate(() => {
        document.documentElement.dataset.theme = "light";
        localStorage.setItem("theme", "light");
      });
      await routePage.waitForTimeout(300);
    }
    const audit = isHtml
      ? await routePage.evaluate(() => ({
          title: document.title,
          h1Count: document.querySelectorAll("h1").length,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          unlabeledImages: [...document.images].filter(
            (image) => !image.hasAttribute("alt"),
          ).length,
          unlabeledButtons: [...document.querySelectorAll("button")].filter(
            (button) =>
              !(button.textContent ?? "").trim() &&
              !button.getAttribute("aria-label") &&
              !button.getAttribute("aria-labelledby"),
          ).length,
        }))
      : null;

    const result = {
      route,
      status: response?.status() ?? null,
      contentType,
      consoleErrors,
      pageErrors,
      ...audit,
    };
    report.routes.push(result);

    if (isHtml && routeScreenshots.has(route)) {
      const slug = route.slice(1).replaceAll("/", "-");
      await routePage.screenshot({
        path: path.join(output, `${slug}-light-1440.png`),
        fullPage: true,
      });
    }

    if (isHtml && darkRouteScreenshots.has(route)) {
      const slug = route.slice(1).replaceAll("/", "-");
      await routePage.evaluate(() => {
        document.documentElement.dataset.theme = "dark";
        localStorage.setItem("theme", "dark");
      });
      await routePage.waitForTimeout(300);
      await routePage.screenshot({
        path: path.join(output, `${slug}-dark-1440.png`),
        fullPage: true,
      });
    }

    if (
      (response?.status() ?? 500) >= 400 ||
      (isHtml && consoleErrors.length) ||
      (isHtml && pageErrors.length) ||
      (audit &&
        (audit.h1Count !== 1 ||
          audit.scrollWidth > audit.clientWidth + 1 ||
          audit.unlabeledImages > 0 ||
          audit.unlabeledButtons > 0))
    ) {
      report.failures.push({ type: "route", ...result });
    }

    routePage.off("console", onConsole);
    routePage.off("pageerror", onPageError);
  }

  await routePage.close();

  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport });
    let mobileMenu = null;
    await page.goto(baseURL, { waitUntil: "networkidle" });
    await page.evaluate(async () => document.fonts.ready);

    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    const overflowElements =
      dimensions.scrollWidth > dimensions.clientWidth + 1
        ? await page.evaluate(() =>
            [...document.querySelectorAll("body *")]
              .map((element) => {
                const rect = element.getBoundingClientRect();
                return {
                  tag: element.tagName.toLowerCase(),
                  className: element.className,
                  left: Math.round(rect.left),
                  right: Math.round(rect.right),
                  width: Math.round(rect.width),
                };
              })
              .filter((item) => item.left < -1 || item.right > innerWidth + 1)
              .slice(0, 12),
          )
        : [];

    if (viewport.width === 390) {
      await page.getByRole("button", { name: "Open navigation" }).click();
      await page.getByRole("navigation", { name: "Mobile navigation" }).waitFor();
      await page.waitForTimeout(300);
      mobileMenu = await page.evaluate(() => {
        const nav = document.querySelector(".mobile-nav");
        if (!nav) return null;
        const rect = nav.getBoundingClientRect();
        const style = getComputedStyle(nav);
        return {
          rect: {
            top: Math.round(rect.top),
            right: Math.round(rect.right),
            bottom: Math.round(rect.bottom),
            left: Math.round(rect.left),
            width: Math.round(rect.width),
            height: Math.round(rect.height),
          },
          background: style.backgroundColor,
          opacity: style.opacity,
          position: style.position,
          stackAtCenter: document
            .elementsFromPoint(innerWidth / 2, innerHeight / 2)
            .slice(0, 5)
            .map((element) => `${element.tagName.toLowerCase()}.${element.className}`),
        };
      });
      await page.screenshot({
        path: path.join(output, "mobile-menu-open-390.png"),
      });
      await page.keyboard.press("Escape");
      await page
        .getByRole("navigation", { name: "Mobile navigation" })
        .waitFor({ state: "hidden" });
      await page.waitForTimeout(100);
    }

    const lightPath = path.join(output, `home-light-${viewport.width}.png`);
    if (viewport.width === 390 || viewport.width === 1440) {
      await page.screenshot({
        path: path.join(output, `home-light-${viewport.width}-fold.png`),
      });
    }
    await page.screenshot({ path: lightPath, fullPage: true });

    const viewportResult = {
      ...viewport,
      ...dimensions,
      overflowElements,
      mobileMenu,
      lightPath,
    };

    if (viewport.width === 390 || viewport.width === 1440) {
      await page.evaluate(() => {
        document.documentElement.dataset.theme = "dark";
        localStorage.setItem("theme", "dark");
      });
      await page.waitForTimeout(300);
      await page.waitForTimeout(250);
      const darkPath = path.join(output, `home-dark-${viewport.width}.png`);
      await page.screenshot({
        path: path.join(output, `home-dark-${viewport.width}-fold.png`),
      });
      await page.screenshot({ path: darkPath, fullPage: true });
      viewportResult.darkPath = darkPath;
    }

    report.viewports.push(viewportResult);
    if (dimensions.scrollWidth > dimensions.clientWidth + 1) {
      report.failures.push({ type: "viewport-overflow", ...viewportResult });
    }
    await page.close();
  }
} finally {
  await browser.close();
}

await writeFile(
  path.join(output, "report.json"),
  `${JSON.stringify(report, null, 2)}\n`,
  "utf8",
);

console.log(JSON.stringify({
  routes: report.routes.length,
  viewports: report.viewports.length,
  failures: report.failures,
}, null, 2));

if (report.failures.length > 0) process.exitCode = 1;
