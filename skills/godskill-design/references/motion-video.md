# Motion and reference video

Use this when the reference is a film, a product video, or a page whose hero is a video.

Official source: `https://github.com/JuneYaooo/rea-video`. Needs Python 3.10+ and ffmpeg.

## Order

1. If the user pasted a YouTube or Bilibili link, read the public title and description with Agent Reach.
2. Study the motion only when pacing, cuts, or type-in-motion will change the page.
3. If the film is a local file the user provided, break it down with rea-video.
4. Translate the breakdown into a motion note for this brief. Rebuild with this project's assets and code.

```bash
rea-video --help
rea-video decompose ref.mp4 -o .taste/video/ref --lang en
rea-video summary .taste/video/ref/breakdown.json
```

Read `VIDEO.md` first, then the timeline. Do not paste `breakdown.json` into the design conversation.

## What to keep

Keep structure, not footage:

- how many shots, and how long the opening holds
- whether type, product UI, or live action carries the idea
- cut rhythm, and whether a move answers a beat
- what must be real material: product UI, a photograph, a screen recording

## What to make

A website motion note names one moment: the load, the first scroll, or the control the visitor uses. Everything else stays still unless the brief asks for more.

Honor `prefers-reduced-motion`. The still frame must still make sense.

Do not republish the reference film, its music, or its footage. Do not claim a shot is live action or generated unless the breakdown and a look at the frames support it. If that call is uncertain, say so.
