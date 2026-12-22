# Floor

These checks hold on every page this skill ships. A pinned brand can choose the colors and the faces. It cannot waive a broken reading experience.

- Text contrast is at least 4.5:1 for body text and 3:1 for large text, against the ground actually behind it.
- The page does not scroll sideways at 390px or 1440px.
- Every image that carries meaning has alt text.
- Every link and button has an accessible name.
- Keyboard focus is visible.
- Motion has a `prefers-reduced-motion` path, and the still page still makes sense.
- No invented metric, testimonial, logo wall, or customer count.
- The first screen shows what this is and the one action.
- Console errors are fixed before the page is called done.

Run:

```bash
node skills/godskill-design/scripts/taste.mjs check <url-or-file>
```

The checker catches overflow, missing names, missing alt text, weak contrast, missing focus rules, missing reduced-motion rules, and console errors. Look at the screenshots for the rest. A passing checker is not a finished critique.
