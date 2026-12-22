# Design evidence

Screenshots and measurements come first. REA is the support tool for a rendered page whose mechanism is still unclear.

Official source: `https://github.com/morluto/rea`, package `rea-agents`. Install only from that project.

## Allowed questions

Ask REA about a public page, or a local page you are building, when the design question is:

- What does this viewport actually look like?
- What changes when this menu, hover, or scroll state opens?
- Is the motion in the page, a canvas, or a video?
- Where does the rebuilt screenshot differ from the locked reference?

Useful commands, after Chrome is open on a loopback debugging port:

```bash
npx -y rea-agents@latest list-browser-targets http://127.0.0.1:9222 --json
npx -y rea-agents@latest capture-web-screenshot http://127.0.0.1:9222 TARGET_ID --json
npx -y rea-agents@latest compare-web-screenshots before.json after.json --json
```

For a declared interaction, use `capture-browser-scenario` with only the actions the design question needs. Save the JSON. Read the screenshot and the changed regions. Cite what was observed and what stayed unknown.

The skill's own capture script is enough for ordinary reference study:

```bash
node skills/godskill-design/scripts/taste.mjs capture <url> --out .taste/ref
```

## Out of scope

This skill does not use REA to decompile binaries, unpack apps, read storage, collect credentials, map private APIs, or rebuild someone else's product.

`analyze-web-bundle` and script export are for a mechanism question the screenshot cannot answer, such as whether a hero is canvas or video. Do not use them to harvest endpoints.

If REA is not installed, continue with the browser capture, computed styles, and a manual look at the interaction. Say that the mechanism was not measured.

## Evidence note

Separate three things in the taste note:

- **Observed:** in the screenshot, the measurement, or the REA result
- **Inferred:** the design reason, marked as a reason
- **Unknown:** what the capture did not show

A token without the reason is a spec sheet. Record why the spacing, type, or accent is doing that job, then apply the reason to this brief with new values.
