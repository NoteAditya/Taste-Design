---
name: godskill-design
description: Design, redesign, critique, and choose the taste style and design theme for a website or web app. Use for landing pages, marketing sites, dashboards, product UI, visual direction, typography, color, layout, motion, copy, and anti-generic design. Use when the user wants the best theme for a site they plan to make. Finds public references with Agent Reach, captures the rendered page, walks the motion roster, uses REA or rea-video only when a screenshot cannot explain the mechanism, then checks the result in a browser. Write every design note in English.
license: MIT
compatibility: Node 22+, Chrome or Chromium. Support tools are installed by scripts/install-support.sh.
---

# Godskill Design

One skill. One direction.

`godskill-design` is the design authority for this repository. It finds the best taste style and design theme for the site the user wants to make, then builds or critiques that page against the rendered result.

Write briefs, theme cards, critiques, and handoff notes in English only.

Read [references/workflow.md](references/workflow.md) before a full build or redesign. Read [references/floor.md](references/floor.md) before calling a page done. Read the matching reference for the stage you are in.

## What this skill does that a theme catalog does not

A fixed theme deck deals a look. This skill derives the look from the subject, the job, and pages that were actually opened.

- The theme comes from the subject's materials, not from a dealt catalog.
- A reference is studied as a rendered page. A text extract is not a visual study.
- Agent Reach opens a public page when ordinary fetch fails or the source is a Reach channel.
- The motion roster is walked on every theme decision. A tool that does not serve the page stays unused.
- REA and rea-video run only when a screenshot cannot explain the mechanism or the film.
- The checker and the critique run on the page that was built, at phone and desktop widths.

Do not install or defer to another design skill for this job. Craft notes already live in this skill's references.

## Trigger

Run this skill when the user asks to:

- design, redesign, refine, critique, or study a website or web app
- find the best taste style or design theme for a site they want to make
- pick a visual direction, palette, type, layout, or motion character

If the brief already pins a brand, font, palette, or era, keep that pin. Choose only the open axes.

## Loop

1. **Brief.** Read the project first. Write what is being made, for whom, the one job, the feeling, the material on hand, and the constraints. Ask once for a missing fact that would change the design. If nobody can answer, infer the feeling and say what you inferred. Never infer a number, a quote, or a logo. Read [references/workflow.md](references/workflow.md) and [references/pages.md](references/pages.md).
2. **Reach.** Collect 3 to 5 public references that do the same job. Start with [references/library.md](references/library.md) when the brief wants studio, production, award-listed, or motion references. Prefer the session's own search and fetch. Use Agent Reach when those fail or the source is a Reach channel. Read [references/reach.md](references/reach.md).
3. **See.** Open each chosen reference in a browser. Capture desktop and phone. Measure type, color, spacing, and overflow. A text extract is not a visual study.
4. **Theme.** Lock one taste style and design theme. Read [references/theme.md](references/theme.md). Walk all 15 tools in [references/roster.md](references/roster.md) and mark each keep or leave, with one English reason.
5. **Explain, only if needed.** If the look depends on motion, a canvas, a video, or an interaction the still frame hides, use REA on that public page or rea-video on the supplied film. Read [references/evidence.md](references/evidence.md) and [references/motion-video.md](references/motion-video.md).
6. **Build.** Implement the locked direction in the project's real stack. Build the opening first, check it, then the rest. The page has as many sections as the job needs. Copy is part of the design. Read [references/craft.md](references/craft.md), [references/anti-slop.md](references/anti-slop.md), and [references/pages.md](references/pages.md).
7. **Check.** Render the page at 390px and 1440px. Run the checker. Look at the screenshots. Fix every fail, then critique. Read [references/floor.md](references/floor.md) and [references/critique.md](references/critique.md).

If the user asked only for the theme, stop after the theme card.

## Theme card

```text
Site: [what is being made]
Theme: [a specific name, not "modern" or "clean"]
Why this theme: [the subject fact that chose it]
Ground: [color and material]
Text: [color]
Accent: [one color and where it is allowed]
Type: [families and roles]
Layout: [first screen and density]
Imagery: [photograph, illustration, product UI, or none]
Motion: [the one moment, and the one tool that makes it]
Tools used: [from the roster]
Tools left: [the rest, with a short reason]
References: [URLs]
```

## Modes

- **Theme:** a subject in, one theme card out. No build unless asked.
- **Build:** a new site or app surface. Full loop.
- **Redesign:** keep product truth, content, and function. Treat the old look as evidence, then lock a replacement.
- **Refine:** keep the current identity. Change only what the request names.
- **Critique:** capture the current page, score it, and fix only what the user asked to change.
- **Study:** a reference URL or video in, a taste note out. No build unless asked.

## Scope

Study public pages and material the user is allowed to open. Learn the decisions, then make an original page for this brief.

Keep reference study on the rendered design: layout, type, color, imagery, motion, and interaction states. Leave APIs, credentials, private data, binaries, and packaged apps out of this skill.

If a page asks for login, a captcha, or payment, stop and say so. Do not switch accounts, proxies, or tools to get past it.

Do not copy a reference's name, logo, photographs, illustrations, or distinctive trade dress. Do not paste its sentences into the new page.

Do not invent metrics, testimonials, logos, or customer counts.

## Commands

```bash
node skills/godskill-design/scripts/taste.mjs capture <url-or-file> --out .taste/ref
node skills/godskill-design/scripts/taste.mjs measure <url-or-file> --out .taste/ref
node skills/godskill-design/scripts/taste.mjs check <url-or-file>
node skills/godskill-design/scripts/taste.mjs doctor
```

`check` exits non-zero when a fail remains. Warnings do not fail the gate.

## Done

The work is done when the brief is answered, the theme belongs to this subject, every roster tool has a keep or leave decision, the floor holds, the rendered page passes the checker at phone and desktop widths, and the critique has no open fail. Name the references used and the one decision that makes the page itself. Write that close in English.
