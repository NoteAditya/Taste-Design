import path from "node:path";
import { fileURLToPath } from "node:url";
import { launchBrowser, openPage, parseArgs, resolveTarget } from "./lib.mjs";

function audit() {
  const fails = [];
  const warnings = [];
  const root = document.documentElement;
  if (root.scrollWidth > root.clientWidth + 1) {
    fails.push({
      id: "overflow-x",
      detail: `Page is ${root.scrollWidth}px wide in a ${root.clientWidth}px viewport.`,
    });
  }
  if (!root.lang) warnings.push({ id: "lang", detail: "The html element has no lang attribute." });
  const h1s = [...document.querySelectorAll("h1")];
  if (h1s.length === 0) warnings.push({ id: "h1", detail: "No h1 on the page." });
  if (h1s.length > 1) warnings.push({ id: "h1-many", detail: `${h1s.length} h1 elements.` });

  for (const image of document.querySelectorAll("img")) {
    if (!image.hasAttribute("alt")) {
      fails.push({ id: "img-alt", detail: image.currentSrc || image.src || "image" });
    }
  }

  const accessibleName = (element) => {
    const labelled = element.getAttribute("aria-label") || element.getAttribute("title") || "";
    const text = (element.innerText || "").trim();
    const imgAlt = element.querySelector("img")?.getAttribute("alt") || "";
    return (labelled || text || imgAlt).trim();
  };
  for (const element of document.querySelectorAll("a,button")) {
    if (!accessibleName(element)) {
      fails.push({ id: "unnamed-control", detail: element.outerHTML.slice(0, 140) });
    }
  }

  const parseColor = (value) => {
    const match = String(value).match(/rgba?\(([^)]+)\)/);
    if (!match) return null;
    const parts = match[1].split(",").map((part) => Number(part.trim()));
    return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] ?? 1 };
  };
  const luminance = ({ r, g, b }) => {
    const channel = (value) => {
      const scaled = value / 255;
      return scaled <= 0.03928 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  };
  const contrast = (a, b) => {
    const left = luminance(a);
    const right = luminance(b);
    const [light, dark] = left > right ? [left, right] : [right, left];
    return (light + 0.05) / (dark + 0.05);
  };
  const backgroundOf = (element) => {
    let current = element;
    while (current) {
      const color = parseColor(getComputedStyle(current).backgroundColor);
      if (color && color.a > 0.9) return color;
      current = current.parentElement;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };

  const texts = [...document.querySelectorAll("h1,h2,h3,p,a,button,li,label")]
    .filter((element) => (element.innerText || "").trim())
    .slice(0, 40);
  for (const element of texts) {
    const style = getComputedStyle(element);
    const box = element.getBoundingClientRect();
    if (style.visibility === "hidden" || style.display === "none" || box.width === 0) continue;
    const foreground = parseColor(style.color);
    if (!foreground) continue;
    const ratio = contrast(foreground, backgroundOf(element));
    const size = Number.parseFloat(style.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
    const minimum = large ? 3 : 4.5;
    if (ratio + 0.05 < minimum) {
      fails.push({
        id: "contrast",
        detail: `${element.tagName.toLowerCase()} contrast ${ratio.toFixed(2)} is below ${minimum}.`,
      });
    }
  }

  let css = "";
  let blockedSheets = 0;
  for (const sheet of document.styleSheets) {
    try {
      for (const rule of sheet.cssRules) css += `${rule.cssText}\n`;
    } catch {
      blockedSheets += 1;
    }
  }
  const interactive = document.querySelector("a[href],button,input,select,textarea,[tabindex]");
  if (interactive) {
    if (!css && blockedSheets) {
      warnings.push({
        id: "focus-unread",
        detail: "Stylesheets could not be read, so the focus rule was not checked.",
      });
    } else if (!/:focus-visible|:focus\b/.test(css)) {
      fails.push({
        id: "focus",
        detail: "Interactive elements have no :focus or :focus-visible rule.",
      });
    }
  }
  const moves = /animation\s*:|transition\s*:|@keyframes/.test(css);
  if (moves && !/prefers-reduced-motion/.test(css)) {
    fails.push({
      id: "reduced-motion",
      detail: "The page animates and has no prefers-reduced-motion rule.",
    });
  }

  if (window.innerWidth <= 500) {
    for (const element of document.querySelectorAll("a,button")) {
      const box = element.getBoundingClientRect();
      if (box.width > 0 && box.height > 0 && (box.width < 24 || box.height < 24)) {
        warnings.push({
          id: "target-size",
          detail: `${accessibleName(element) || element.tagName} is ${Math.round(box.width)}x${Math.round(box.height)}.`,
        });
      }
    }
  }

  return { fails, warnings };
}

export async function check(targetInput, options = {}) {
  const target = resolveTarget(targetInput);
  const widths = options.widths || [1440, 390];
  const browser = await launchBrowser();
  const viewports = [];
  try {
    for (const width of widths) {
      const { page, consoleErrors } = await openPage(browser, target, width, width <= 500 ? 844 : 900);
      const result = await page.evaluate(audit);
      if (consoleErrors.length) {
        result.fails.push({ id: "console", detail: consoleErrors.slice(0, 5).join(" | ") });
      }
      viewports.push({ width, ...result });
      await page.close();
    }
  } finally {
    await browser.close();
  }
  const fails = viewports.flatMap((viewport) => viewport.fails.map((fail) => ({ width: viewport.width, ...fail })));
  const warnings = viewports.flatMap((viewport) =>
    viewport.warnings.map((warning) => ({ width: viewport.width, ...warning })),
  );
  return { target, ok: fails.length === 0, fails, warnings, viewports };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = parseArgs(process.argv.slice(2));
  const report = await check(args._[0]);
  console.log(JSON.stringify(report, null, 2));
  process.exit(report.ok ? 0 : 1);
}
