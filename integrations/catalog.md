# Support catalog

`taste-design` is the design skill. The tools below answer one kind of question each. They are installed locally. This repository does not vendor their source.

## Reach

| Tool | Source | Job |
| --- | --- | --- |
| Agent Reach | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | Find and read public pages and platform references when the session's own fetch fails or the source is a Reach channel |

Install from the official GitHub release zip with `uv`. Do not install the unrelated PyPI package named `agent-reach`.

Default channels after `agent-reach setup`: web, GitHub, YouTube, V2EX, Bilibili. Optional channels stay off until the user asks to add them.

A successful read returns text. The design study still opens the URL and captures the rendered page.

## Rendered evidence

| Tool | Source | Job |
| --- | --- | --- |
| REA | [morluto/rea](https://github.com/morluto/rea), npm `rea-agents` | Explain a rendered page mechanism when a screenshot and computed styles are not enough |
| rea-video | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | Break down a reference film or hero video shot by shot |

Install REA only from `morluto/rea`, `rea.tools`, or the `rea-agents` npm package. Trojanized copies have used similar names.

## Design notes this skill already folded in

These projects informed the craft and critique references. They are not installed as peer design authorities.

- Anthropic frontend-design
- Leonxlnx/taste-skill
- Impeccable
- UI UX Pro Max
- Emil Kowalski design-engineering notes
- Vercel web interface guidelines
- Refero and Mobbin, when those libraries are connected

## awesome-rea

[awesomerea/awesome-rea](https://github.com/awesomerea/awesome-rea) is a catalog. From it, this skill uses only the official REA skill `reverse-engineer-anything` and the rea-video skill.

Left out, because they are outside website taste work:

- binary, firmware, malware, game, and credential projects
- API discovery and client generation
- tools whose job is to rebuild someone else's product or extract a site's private interface
- unofficial REA forks and similarly named packages
