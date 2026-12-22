import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { launchBrowser, openPage, parseArgs, resolveTarget, widthsFrom } from "./lib.mjs";

export async function capture(targetInput, options = {}) {
  const target = resolveTarget(targetInput);
  const outDir = path.resolve(options.out || ".taste/capture");
  const widths = options.widths || [1440, 1024, 768, 390];
  await mkdir(outDir, { recursive: true });
  const browser = await launchBrowser();
  const shots = [];
  try {
    for (const width of widths) {
      const { page } = await openPage(browser, target, width, width <= 500 ? 844 : 900);
      const file = path.join(outDir, `${width}.png`);
      await page.screenshot({ path: file, fullPage: Boolean(options.fullPage) });
      shots.push({ width, file });
      await page.close();
    }
  } finally {
    await browser.close();
  }
  const manifest = { target, shots };
  await writeFile(path.join(outDir, "capture.json"), JSON.stringify(manifest, null, 2));
  return manifest;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = parseArgs(process.argv.slice(2));
  const manifest = await capture(args._[0], {
    out: args.out,
    widths: widthsFrom(args),
    fullPage: Boolean(args["full-page"]),
  });
  console.log(JSON.stringify(manifest, null, 2));
}
