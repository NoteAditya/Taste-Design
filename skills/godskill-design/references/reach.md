# Agent Reach

Agent Reach is the reach layer. It finds and reads public references so the design loop can study them. It does not judge taste, and it does not replace a browser screenshot.

Official install: `https://github.com/Panniantong/Agent-Reach`. Do not install the unrelated PyPI package named `agent-reach`.

## When to use it

Use the session's own search and fetch first for a normal public page.

Use Agent Reach when:

- those tools are missing, fail, or return a shell without the page body
- the user pasted a link Reach can read
- the reference lives on a platform channel: web, YouTube, GitHub, V2EX, Bilibili, or a channel the user has added

```bash
agent-reach channels
agent-reach web search "independent bookstore website" --limit 5
agent-reach read https://example.com
agent-reach web read https://example.com
```

Every command prints one JSON object. `ok: true` means read `items`. `ok: false` means follow `error.hint` and stop on login, captcha, rate limit, or a blocked platform.

## What to take from a read

Reach returns text: title, URL, and body. Use that to decide whether the reference is relevant, what the page claims, and which URL to open in the browser.

Then open the URL and capture it. Design decisions come from the rendered page.

For a YouTube or Bilibili reference, read the title and description first. If pacing, type-in-motion, or shot rhythm matters, continue with [motion-video.md](motion-video.md).

## Login and blocks

Public pages first. If Reach returns `NEED_LOGIN`, keep the public results and tell the user. The user logs in themselves with `agent-reach login <channel>` when they want that.

On `PLATFORM_BLOCKED`, `RATE_LIMITED`, or `BUSY`, stop that attempt. Do not rotate accounts, backends, or browsers.

Reach is read-only. Do not post, comment, like, or message.

## After the page is reachable

A reachable page is ready for capture, measure, and, only if needed, REA. Reach getting the text is not permission to extract the site's private interface.
