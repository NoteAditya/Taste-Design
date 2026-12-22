# Support catalog

`godskill-design` is the design skill. The tools below answer one kind of question each. They are installed locally. This repository does not vendor their source.

Hallmark and Leonxlnx taste-skill are not installed. This skill chooses a theme from the subject and from rendered references.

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

## Design references

Refero and Mobbin are reference libraries when those tools are connected. They do not replace the browser capture.

Hallmark and Leonxlnx taste-skill stay uninstalled. The craft, floor, and critique notes live in `skills/godskill-design/references`.

## Theme roster

When the user wants the best taste style and design theme for a site, `godskill-design` walks these 15 sources and locks one theme. Each source keeps its own job. A source that does not serve the site stays unused.

| # | Source | Job in the theme trigger |
| --- | --- | --- |
| 1 | affectUI | Agent and SaaS screens, after the theme is locked |
| 2 | Anime.js | SVG draw, stagger, or a timed sequence |
| 3 | Blender | An original 3D still or short render |
| 4 | Lottie | A supplied or small vector loop |
| 5 | Konva | An interactive canvas surface |
| 6 | Motion | Interface response |
| 7 | LUME | A lightweight 2D or 3D scene in the page |
| 8 | Manim | A precise explainer clip |
| 9 | gifenc | A GIF proof of the theme motion |
| 10 | Remotion skills | A rendered film or hero video made in code |
| 11 | Ola | Smoothing a value that keeps changing |
| 12 | Two.js | A drawn 2D signature scene |
| 13 | Motion Canvas | A designed explainer film |
| 14 | Shifty | A numeric tween outside the DOM |
| 15 | TweenJS | Tweens on an existing CreateJS surface |

## awesome-rea

[awesomerea/awesome-rea](https://github.com/awesomerea/awesome-rea) is a catalog. From it, this skill uses only the official REA skill `reverse-engineer-anything` and the rea-video skill.

Left out, because they are outside website taste work:

- binary, firmware, malware, game, and credential projects
- API discovery and client generation
- tools whose job is to rebuild someone else's product or extract a site's private interface
- unofficial REA forks and similarly named packages
