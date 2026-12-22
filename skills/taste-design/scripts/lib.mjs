import { access } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  process.env.TASTE_CHROME,
  "/usr/local/bin/google-chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);

export async function findChrome() {
  for (const candidate of CHROME_CANDIDATES) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // Try the next known browser path.
    }
  }
  throw new Error("Chrome or Chromium was not found. Set CHROME_PATH to the browser executable.");
}

export function resolveTarget(input) {
  if (!input) throw new Error("Pass a URL or a local HTML file.");
  if (/^https?:\/\//i.test(input) || input.startsWith("file:")) return input;
  return pathToFileURL(path.resolve(input)).href;
}

export async function launchBrowser() {
  const executablePath = await findChrome();
  return puppeteer.launch({
    executablePath,
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
  });
}

export async function openPage(browser, target, width, height = 900) {
  const page = await browser.newPage();
  const consoleErrors = [];
  page.on("pageerror", (error) => consoleErrors.push(String(error.message || error)));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(target, { waitUntil: "networkidle0", timeout: 45000 });
  return { page, consoleErrors };
}

export function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) args[key] = true;
      else {
        args[key] = next;
        i += 1;
      }
    } else args._.push(token);
  }
  return args;
}

export function widthsFrom(args) {
  if (!args.widths) return [1440, 1024, 768, 390];
  return String(args.widths)
    .split(",")
    .map((value) => Number(value.trim()))
    .filter((value) => Number.isFinite(value) && value > 0);
}
