import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { capture } from "../skills/godskill-design/scripts/capture.mjs";
import { measure } from "../skills/godskill-design/scripts/measure.mjs";
import { check } from "../skills/godskill-design/scripts/check.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clean = path.join(root, "fixtures/clean.html");
const broken = path.join(root, "fixtures/broken.html");

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const out = await mkdtemp(path.join(os.tmpdir(), "taste-"));
try {
  const cleanReport = await check(clean);
  assert(cleanReport.ok, `clean fixture should pass: ${JSON.stringify(cleanReport.fails)}`);

  const brokenReport = await check(broken);
  const ids = new Set(brokenReport.fails.map((fail) => fail.id));
  for (const id of ["overflow-x", "img-alt", "contrast", "unnamed-control", "console", "focus", "reduced-motion"]) {
    assert(ids.has(id), `broken fixture should fail ${id}: ${JSON.stringify(brokenReport.fails)}`);
  }

  const shots = await capture(clean, { out, widths: [1440, 390] });
  assert(shots.shots.length === 2, "capture should write two widths");
  for (const shot of shots.shots) {
    const bytes = await readFile(shot.file);
    assert(bytes.length > 1000, `screenshot ${shot.file} is too small`);
  }

  const measured = await measure(clean, { out, width: 1440 });
  assert(measured.type.h1?.text.includes("Harbor ledger"), "measure should read the h1");
  assert(measured.overflowX === false, "clean fixture should not overflow");

  const themeSkill = await readFile(path.join(root, "skills/godskill-design/SKILL.md"), "utf8");
  const roster = await readFile(path.join(root, "skills/godskill-design/references/roster.md"), "utf8");
  assert(themeSkill.includes("name: godskill-design"), "the design skill needs its trigger name");
  assert(themeSkill.includes("English only"), "the design skill must require English");
  const floor = await readFile(path.join(root, "skills/godskill-design/references/floor.md"), "utf8");
  const pages = await readFile(path.join(root, "skills/godskill-design/references/pages.md"), "utf8");
  assert(floor.includes("prefers-reduced-motion"), "floor must require reduced motion");
  assert(pages.includes("section count"), "page kinds must reject a section quota");
  const library = JSON.parse(await readFile(path.join(root, "skills/godskill-design/references/library.json"), "utf8"));
  assert(library.baseline.length === 13, "library needs the 13 baseline studios");
  assert(library.references.length === 100, "library needs 100 more award references");
  assert(library.references.every((item) => item.url && item.awardUrl && item.reachChars >= 200), "each award reference needs a live URL and a Reach read");
  assert(library.motionReels.length >= 8, "library needs motion reels");
  assert(themeSkill.includes("library.md"), "the skill must point at the reference library");
  assert(!themeSkill.includes("npx skills add Leonxlnx/taste-skill"), "the skill must not install taste-skill");
  assert(!themeSkill.includes("nutlope/hallmark"), "the skill must not install Hallmark");
  for (const source of [
    "flohoeller/affectui",
    "juliangarnier/anime",
    "blender/blender",
    "airbnb/lottie-web",
    "konvajs/konva",
    "motiondivision/motion",
    "lume/lume",
    "ManimCommunity/manim",
    "mattdesl/gifenc",
    "remotion-dev/skills",
    "franciscop/ola",
    "jonobr1/two.js",
    "motion-canvas/motion-canvas",
    "jeremyckahn/shifty",
    "CreateJS/TweenJS",
  ]) {
    assert(roster.includes(source), `roster is missing ${source}`);
  }

  console.log("taste checks passed");
} finally {
  await rm(out, { recursive: true, force: true });
}
