# Taste Design

One skill for designing, redesigning, and critiquing websites and web apps.

`skills/taste-design` owns the taste loop. Support tools only answer the question they are good at:

1. **Agent Reach** finds and reads a public reference when ordinary fetch is missing or incomplete.
2. **The browser** captures and measures the rendered page. The screenshot is the ground truth.
3. **REA** explains a hidden rendered mechanism only when the screenshot cannot.
4. **rea-video** breaks down a reference film or hero video.

## Install

```bash
npm install
npm run install-support
```

`install-support` installs Agent Reach from the official GitHub release, the official `rea-agents` CLI, and the official REA and rea-video skills into `support/`. It does not install the unrelated PyPI package named `agent-reach`.

The default Reach channels are web, GitHub, YouTube, V2EX, and Bilibili. The web channel can search and read a public page. Add an optional channel only when you ask for it. If a channel needs login, you log in yourself.

Copy or link `skills/taste-design` into the agent's skill directory, for example `.agents/skills/taste-design`.

## Commands

```bash
node skills/taste-design/scripts/taste.mjs capture <url-or-file> --out .taste/ref
node skills/taste-design/scripts/taste.mjs measure <url-or-file> --out .taste/ref
node skills/taste-design/scripts/taste.mjs check <url-or-file>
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

See [skills/taste-design/SKILL.md](skills/taste-design/SKILL.md) and [integrations/catalog.md](integrations/catalog.md).
