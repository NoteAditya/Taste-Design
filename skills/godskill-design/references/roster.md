# Theme roster

These 15 sources are the motion roster for `godskill-design`. Walk every row on each theme request. Use a tool only when the locked theme needs that job.

Official skills are installed locally by `scripts/install-support.sh`. Libraries are installed into `support/motion`. This repository does not vendor their source.

| # | Source | What it is | Use it for a website theme when |
| --- | --- | --- | --- |
| 1 | [flohoeller/affectui](https://github.com/flohoeller/affectui), skill `affectui` | React UI for agent and SaaS screens, with its own motion | The site is an agent product, AI chat, or SaaS app and the theme needs those screens |
| 2 | [juliangarnier/anime](https://github.com/juliangarnier/anime), npm `animejs` | Timeline, stagger, SVG draw and morph | The theme's one motion moment is an SVG draw, a stagger, or a timed sequence |
| 3 | [blender/blender](https://github.com/blender/blender) | 3D modeling and rendering | The theme needs an original still or short render of a 3D object the brief owns |
| 4 | [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | Plays a Lottie vector animation | The brief supplies a Lottie file, or the theme needs one small vector loop |
| 5 | [konvajs/konva](https://github.com/konvajs/konva) | Interactive canvas | The site itself is a canvas editor, map, or drag surface |
| 6 | [motiondivision/motion](https://github.com/motiondivision/motion), npm `motion` | UI motion for React and JavaScript | The theme's motion is interface response: enter, layout, hover, or a shared element |
| 7 | [lume/lume](https://github.com/lume/lume), npm `lume` | HTML elements for 2D and 3D scenes | The theme needs a lightweight 3D or CSS3D scene in the page |
| 8 | [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | Programmatic explainer animation | The site teaches a precise visual idea and needs an original explainer clip |
| 9 | [mattdesl/gifenc](https://github.com/mattdesl/gifenc) | Encodes frames as a GIF | The user asked for a GIF proof of the theme's motion |
| 10 | [remotion-dev/skills](https://github.com/remotion-dev/skills), skill `remotion-best-practices` | Official Remotion agent skills | The theme needs a rendered film, hero video, or frame sequence made in code |
| 11 | [franciscop/ola](https://github.com/franciscop/ola) | Smooths a value that keeps changing | A live number, meter, or pointer in the theme should ease instead of jump |
| 12 | [jonobr1/two.js](https://github.com/jonobr1/two.js) | 2D drawing to SVG, canvas, or WebGL | The theme's signature is a drawn 2D scene |
| 13 | [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | Code-drawn explainer video | The theme needs a designed explainer film with a timeline |
| 14 | [jeremyckahn/shifty](https://github.com/jeremyckahn/shifty) | Tween numbers with no DOM | The theme needs a numeric tween outside the DOM, such as a canvas value |
| 15 | [CreateJS/TweenJS](https://github.com/CreateJS/TweenJS), npm `tweenjs` and `@createjs/tweenjs` | Tween object and CSS properties | An existing CreateJS surface needs its own tween. New pages use Motion or Anime instead |

## How to decide

Start from the subject and the still page. CSS is enough when a short transition answers the action.

Pick at most one primary motion tool. A second tool is allowed only when the first cannot do the job, for example Lottie playback plus a CSS hover.

Leave Blender, Manim, Motion Canvas, and Remotion unused unless the theme needs an original rendered asset. Do not render a film to decorate a page that a still frame already explains.

affectUI is a component source for agent and SaaS screens. It does not choose the theme. Read its installed skill before using an item, and only after the theme is locked.

## Install check

```bash
node scripts/doctor.mjs
```

The doctor report lists each of the 15. A missing tool does not block the theme card. Name the missing tool and continue with the tools that are present.
