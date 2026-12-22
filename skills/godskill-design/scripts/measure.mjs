import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { launchBrowser, openPage, parseArgs, resolveTarget } from "./lib.mjs";

function collect() {
  const visible = (element) => {
    const style = getComputedStyle(element);
    const box = element.getBoundingClientRect();
    return style.display !== "none" && style.visibility !== "hidden" && box.width > 0 && box.height > 0;
  };
  const textNodes = [...document.querySelectorAll("h1,h2,h3,p,a,button,li,label,span")]
    .filter((element) => visible(element) && element.innerText && element.innerText.trim())
    .slice(0, 80);
  const fonts = new Map();
  const colors = new Map();
  for (const element of textNodes) {
    const style = getComputedStyle(element);
    fonts.set(style.fontFamily, (fonts.get(style.fontFamily) || 0) + 1);
    colors.set(style.color, (colors.get(style.color) || 0) + 1);
  }
  const sample = (selector) => {
    const element = document.querySelector(selector);
    if (!element || !visible(element)) return null;
    const style = getComputedStyle(element);
    return {
      text: element.innerText.trim().slice(0, 120),
      fontFamily: style.fontFamily,
      fontSize: style.fontSize,
      fontWeight: style.fontWeight,
      lineHeight: style.lineHeight,
      color: style.color,
    };
  };
  return {
    title: document.title,
    lang: document.documentElement.lang || null,
    viewport: { width: window.innerWidth, height: window.innerHeight },
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    background: getComputedStyle(document.body).backgroundColor,
    fonts: [...fonts.entries()].sort((a, b) => b[1] - a[1]).map(([family, count]) => ({ family, count })),
    textColors: [...colors.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([color, count]) => ({ color, count })),
    type: {
      h1: sample("h1"),
      h2: sample("h2"),
      body: sample("p"),
    },
  };
}

export async function measure(targetInput, options = {}) {
  const target = resolveTarget(targetInput);
  const width = Number(options.width || 1440);
  const browser = await launchBrowser();
  try {
    const { page } = await openPage(browser, target, width);
    const result = await page.evaluate(collect);
    result.target = target;
    if (options.out) {
      const outDir = path.resolve(options.out);
      await mkdir(outDir, { recursive: true });
      await writeFile(path.join(outDir, `measure-${width}.json`), JSON.stringify(result, null, 2));
    }
    return result;
  } finally {
    await browser.close();
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = parseArgs(process.argv.slice(2));
  const result = await measure(args._[0], { out: args.out, width: args.width });
  console.log(JSON.stringify(result, null, 2));
}
