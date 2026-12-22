# Workflow

## Brief

Write this before any reference search:

```text
Making: [site, page, or app surface]
For: [who]
Job: [the one action or understanding]
Feeling: [specific, not "modern" or "clean"]
Must keep: [brand, content, stack, constraints]
Open: [what the brief does not pin]
```

If the subject is missing, propose one concrete subject and continue. A cafe, a ledger, and a toy do not share a visual system.

## Reach for references

Need references that match the job, not the vibe word.

1. Check [library.md](library.md) for a baseline studio or an award-listed site that does the same job.
2. Search with the tools already in the session.
3. If search or fetch fails, returns a shell, or the source is YouTube, Bilibili, GitHub, or another Reach channel, follow [reach.md](reach.md).
4. Keep 3 to 5 references. One is a clone risk. Ten is an average.
5. For each reference, record the URL, what job it does well, and what must not be copied.

Design libraries such as Refero or Mobbin are valid reference sources when they are available. Use them the same way: several references, one locked direction.

## See the page

For each reference that will influence the lock:

```bash
node skills/godskill-design/scripts/taste.mjs capture <url> --out .taste/refs/<name>
node skills/godskill-design/scripts/taste.mjs measure <url> --out .taste/refs/<name>
```

Look at the screenshots. Then read the measurements. When they disagree, the screenshot wins. A color that covers a small decorative area is not the brand color.

Record:

- first screen: what is seen before scrolling, and what the page wants the visitor to do
- type: families, sizes, weight, line length
- color: ground, text, one accent, and where the accent is allowed
- space: what is tight, what is open, and whether grouping uses space or boxes
- imagery: photograph, illustration, product UI, or none
- motion: none, one entrance, or interaction response

## Explain only the hidden part

Stay with screenshots and measurements when they answer the design question.

Use REA when the question is mechanical and visual:

- the motion is not explained by CSS the page already shows
- a hover, menu, or scroll state changes the layout
- the rebuilt page looks different and the screenshot compare needs a region

Use rea-video when the reference is a film, a launch video, or a hero whose pacing matters.

## Lock

Write a short ledger before code:

```text
Direction: [one sentence]
From: [dominant reference or brief]
Keep: [traits that must survive]
Drop: [traits that belong to the reference, not this brief]
Type: [families and roles]
Color: [4 to 6 named values and their jobs]
Layout: [alignment, density, first screen]
Signature: [the one memorable move]
Motion: [the one moment, or none]
Copy voice: [plain description]
```

Review the ledger against the brief. If a line would fit any similar page, rewrite it.

## Build

Build in the project's stack. Match the lock. Use real content from the brief. Mark invented facts as invented, and do not invent reviews, customers, or metrics. Choose the page kind in [pages.md](pages.md). Build the opening first and check it before the rest of the page.

Marketing pages can carry a strong point of view. App UI should stay learnable: familiar controls, visible state, and density that fits the task.

## Check and critique

```bash
node skills/godskill-design/scripts/taste.mjs capture <local-url> --out .taste/build
node skills/godskill-design/scripts/taste.mjs check <local-url>
```

Look at the screenshots after the checker passes. The checker catches overflow, missing names, weak contrast, missing focus rules, missing reduced-motion rules, and console errors. It does not decide taste. The floor and the critique do. Read [floor.md](floor.md).

Fix, recapture, and stop when the open fails are gone.
