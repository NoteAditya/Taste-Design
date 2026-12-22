#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { capture } from "./capture.mjs";
import { measure } from "./measure.mjs";
import { check } from "./check.mjs";
import { findChrome, parseArgs, widthsFrom } from "./lib.mjs";

const command = process.argv[2];
const args = parseArgs(process.argv.slice(3));

function usage() {
  console.log(`godskill-design

  taste.mjs capture <url-or-file> [--out dir] [--widths 1440,390] [--full-page]
  taste.mjs measure <url-or-file> [--out dir] [--width 1440]
  taste.mjs check <url-or-file>
  taste.mjs doctor`);
}

function probe(commandName, commandArgs) {
  const result = spawnSync(commandName, commandArgs, { encoding: "utf8" });
  return result.status === 0 ? "ready" : "missing";
}

if (!command || command === "help" || args.help) {
  usage();
  process.exit(command ? 0 : 1);
}

if (command === "doctor") {
  const chrome = await findChrome();
  const report = {
    chrome,
    agentReach: probe("agent-reach", ["version"]),
    rea: probe("npx", ["--no-install", "rea-agents", "--help"]),
    reaVideo: probe("rea-video", ["--help"]),
  };
  console.log(JSON.stringify(report, null, 2));
  process.exit(0);
}

const target = args._[0];
if (!target) {
  usage();
  process.exit(1);
}

if (command === "capture") {
  const manifest = await capture(target, {
    out: args.out,
    widths: widthsFrom(args),
    fullPage: Boolean(args["full-page"]),
  });
  console.log(JSON.stringify(manifest, null, 2));
} else if (command === "measure") {
  const result = await measure(target, { out: args.out, width: args.width });
  console.log(JSON.stringify(result, null, 2));
} else if (command === "check") {
  const report = await check(target);
  console.log(JSON.stringify(report, null, 2));
  process.exit(report.ok ? 0 : 1);
} else {
  usage();
  process.exit(1);
}
