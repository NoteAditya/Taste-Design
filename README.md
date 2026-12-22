# Godskill Design

One skill for the taste style, the design theme, and the finished page of a website or web app.

`skills/godskill-design` is the trigger. It finds the best theme for the site the user wants to make, then builds or critiques that page. Design notes are written in English.

The skill does not install Hallmark or Leonxlnx taste-skill. It uses the tools below, each for one job:

1. **Agent Reach** finds and reads a public reference when ordinary fetch is missing or incomplete. The skill also keeps a library of baseline studios and award-listed sites.
2. **The browser** captures and measures the rendered page. The screenshot is the ground truth.
3. **The motion roster** walks 15 tools and keeps only the ones this theme needs.
4. **REA** explains a hidden rendered mechanism only when the screenshot cannot.
5. **rea-video** breaks down a reference film or hero video.

## Install

```bash
npm install
npm run install-support
```

`install-support` installs Agent Reach from the official GitHub release, the official `rea-agents` CLI, the official REA, rea-video, affectUI, and Remotion skills, the motion libraries, Blender, and Manim. It does not install the unrelated PyPI package named `agent-reach`.

Copy or link `skills/godskill-design` into the agent's skill directory, for example `.agents/skills/godskill-design`.

## Commands

```bash
node skills/godskill-design/scripts/taste.mjs capture <url-or-file> --out .taste/ref
node skills/godskill-design/scripts/taste.mjs measure <url-or-file> --out .taste/ref
node skills/godskill-design/scripts/taste.mjs check <url-or-file>
npm test
npm run doctor
```

When a reference cannot be read directly:

```bash
agent-reach web search "independent bookstore website" --limit 5
agent-reach read https://example.com
```

Then open that URL and capture it. A text extract is not a visual study.

## Scope

Study public pages and material you are allowed to open. Learn the decisions, then make an original page for the brief.

If a page asks for login, a captcha, or payment, stop. Do not copy a reference's name, logo, photographs, or distinctive trade dress.

See [skills/godskill-design/SKILL.md](skills/godskill-design/SKILL.md) and [integrations/catalog.md](integrations/catalog.md).
