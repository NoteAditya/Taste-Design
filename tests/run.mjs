import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { capture } from "../skills/taste-design/scripts/capture.mjs";
import { measure } from "../skills/taste-design/scripts/measure.mjs";
import { check } from "../skills/taste-design/scripts/check.mjs";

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
  for (const id of ["overflow-x", "img-alt", "contrast", "unnamed-control", "console"]) {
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

  console.log("taste checks passed");
} finally {
  await rm(out, { recursive: true, force: true });
}
