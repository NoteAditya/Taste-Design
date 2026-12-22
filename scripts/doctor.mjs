#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { findChrome } from "../skills/godskill-design/scripts/lib.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.env.PATH = `${process.env.HOME}/.local/bin:${process.env.PATH || ""}`;

function run(command, args) {
  const result = spawnSync(command, args, { encoding: "utf8" });
  return {
    ok: result.status === 0,
    output: `${result.stdout || ""}${result.stderr || ""}`.trim(),
  };
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

const chrome = await findChrome().catch((error) => error.message);
const reach = run("agent-reach", ["version"]);
const reachDoctor = reach.ok ? run("agent-reach", ["doctor", "--text"]) : { ok: false, output: "" };
const rea = run("npx", ["--no-install", "rea-agents", "--help"]);
const video = run("rea-video", ["--help"]);
const motionRoot = path.join(root, "support/motion/node_modules");
const motionPackages = [
  "animejs",
  "lottie-web",
  "konva",
  "motion",
  "lume",
  "gifenc",
  "ola",
  "two.js",
  "@motion-canvas/core",
  "shifty",
  "tweenjs",
  "@createjs/tweenjs",
  "remotion",
];
const motion = {};
for (const name of motionPackages) {
  motion[name] = (await exists(path.join(motionRoot, name, "package.json"))) ? "ready" : "missing";
}

const report = {
  node: process.version,
  chrome,
  puppeteer: await exists(path.join(root, "node_modules/puppeteer-core/package.json")),
  agentReach: reach.ok ? JSON.parse(reach.output).result?.version || "ready" : "missing",
  agentReachDoctor: reachDoctor.output,
  reaCli: rea.ok ? "ready" : "missing",
  reaSkill: await exists(path.join(root, "support/rea/SKILL.md")),
  reaVideoCli: video.ok ? "ready" : "missing",
  reaVideoSkill: await exists(path.join(root, "support/rea-video/SKILL.md")),
  ffmpeg: run("ffmpeg", ["-version"]).ok,
  affectuiSkill: await exists(path.join(root, "support/affectui/SKILL.md")),
  remotionSkill: await exists(path.join(root, "support/remotion/SKILL.md")),
  blender: run("blender", ["--version"]).ok ? "ready" : "missing",
  manim: run("manim", ["--version"]).ok ? "ready" : "missing",
  motion,
};

console.log(JSON.stringify(report, null, 2));

const required = typeof chrome === "string" && !chrome.includes(" ") && report.puppeteer;
process.exit(required ? 0 : 1);
