---
name: taste-design
description: Design, redesign, critique, and polish websites and web apps with one research-first taste loop. Use for landing pages, marketing sites, dashboards, product UI, visual direction, typography, color, layout, motion, copy, and anti-generic design. Finds public references with Agent Reach, studies the rendered page, uses REA or rea-video only when a screenshot cannot explain the mechanism, then checks the result in a browser.
license: MIT
compatibility: Node 22+, Chrome or Chromium. Agent Reach, REA, and rea-video are support tools installed by scripts/install-support.sh.
---

# Taste Design

One skill owns the design. Support tools only answer the question they are good at.

- **Agent Reach** finds and reads a public reference when the agent's own search or fetch is missing, blocked, or incomplete.
- **The browser** is the ground truth for how a page looks. Capture and measure it.
- **REA** explains a rendered mechanism only when the screenshot and computed styles cannot: motion source, open/hover/scroll state, or a visual mismatch.
- **rea-video** breaks down a reference film or hero video shot by shot.

Read [references/workflow.md](references/workflow.md) before a full build or redesign. Read the matching reference for the stage you are in.

## Authority

`taste-design` is the design authority. Other design skills may supply a narrow craft note after the direction is locked. They do not replace this loop.

The brief wins. A pinned brand, font, palette, era, or layout stays, even when it overlaps a common generated look. Where the brief leaves an axis open, choose for this subject.

## Loop

1. **Brief.** Write what is being made, for whom, the one job, the feeling, and the constraints. Ask only for a missing fact that would change the design.
2. **Reach.** Collect 3 to 5 public references. Prefer the agent's own search and fetch. Use Agent Reach when those fail or the source is a platform Reach covers: `agent-reach web search`, `agent-reach read <url>`, or the matching channel. Read [references/reach.md](references/reach.md).
3. **See.** Open each chosen reference in a browser. Capture desktop and phone. Measure type, color, spacing, and overflow with `node skills/taste-design/scripts/taste.mjs`. A text extract is not a visual study.
4. **Explain, only if needed.** If the look depends on motion, a canvas, a video, or an interaction the still frame hides, use REA on that public page or rea-video on the supplied film. Read [references/evidence.md](references/evidence.md) and [references/motion-video.md](references/motion-video.md).
5. **Lock.** Pick one dominant direction. Secondary references may add a narrow detail. Write the decision ledger: choice, evidence, and why. Do not average references into a middle.
6. **Build.** Implement the locked direction with the project's real stack. Copy is part of the design. Read [references/craft.md](references/craft.md) and [references/anti-slop.md](references/anti-slop.md).
7. **Check.** Render the page. Run the checker. Look at the screenshots. Fix every fail, then critique. Read [references/critique.md](references/critique.md). Stop after the rendered page matches the lock, or report what still fails and why.

## Modes

- **Build** a new site or app surface: full loop.
- **Redesign:** keep product truth, content, and function. Treat the old look as evidence, then lock a replacement. Do not polish the discarded look into a compromise.
- **Refine:** keep the current identity. Change only what the request names.
- **Critique:** capture the current page, score it against the brief and the critique rubric, and fix only what the user asked to change.
- **Study:** a reference URL or video in, a taste note out. No build unless asked.

## Scope

Study public pages and material the user is allowed to open. Learn the decisions, then make an original page for this brief.

Keep reference study on the rendered design: layout, type, color, imagery, motion, and interaction states. Leave APIs, credentials, private data, binaries, and packaged apps out of this skill.

If a page asks for login, a captcha, or payment, stop and say so. Do not switch accounts, proxies, or tools to get past it.

Do not copy a reference's name, logo, photographs, illustrations, or distinctive trade dress. Do not paste its sentences into the new page.

## Commands

From the project that contains this skill, or with the skill path:

```bash
node skills/taste-design/scripts/taste.mjs capture <url-or-file> --out .taste/ref
node skills/taste-design/scripts/taste.mjs measure <url-or-file> --out .taste/ref
node skills/taste-design/scripts/taste.mjs check <url-or-file>
node skills/taste-design/scripts/taste.mjs doctor
```

`check` exits non-zero when a fail remains. Warnings do not fail the gate.

## Done

The work is done when the brief is answered, the direction is specific to this subject, the rendered page passes the checker at phone and desktop widths, and the critique has no open fail. Name the references used and the one decision that makes the page itself.
