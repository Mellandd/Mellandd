# Design: Mellandd, the academic website

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: atmospheric
- Shape of the first page: Index-First (name over the trajectory, then research lines, one result, the publications index, projects)
- Theme: brand (the site's own: dark paper, Geist Pixel display, a cyan signal, the `<JL/>` wordmark)
- Axes: dark/pixel/chromatic-cyan · posture: Restrained

## Tokens
`src/tokens.css` is the source of truth; `tailwind.config.ts` maps every Tailwind and shadcn colour onto it. The roles:
```css
:root {
  --color-paper: oklch(15.5% 0.014 245);  --color-paper-2: oklch(19% 0.016 243);  --color-paper-3: oklch(23% 0.018 242);
  --color-ink: oklch(94.5% 0.008 225);  --color-ink-2: oklch(82% 0.014 230);  --color-muted: oklch(68% 0.018 238);
  --color-rule: oklch(29% 0.018 242);  --color-rule-2: oklch(38% 0.02 240);
  --color-accent: oklch(81% 0.135 212);  --color-accent-ink: oklch(19% 0.035 235);  --color-focus: oklch(84% 0.15 208);
  --color-accent-2: oklch(81% 0.135 75);  /* amber: only for what is planned (the thesis defence) */
  --font-display: "Geist Pixel Square", ui-monospace, monospace;  --font-body: "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "Geist Mono", ui-monospace, monospace;  /* one role: years, dates and figures */
  --radius-card: 6px;  --radius-pill: 999px;  --rule-hair: 1px;  --shadow-card: none;
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `src/tokens.css`. The fonts are self-hosted in `src/assets/fonts` (Geist and Geist Mono under the SIL Open Font License).

## Rules
- Heads in Geist Pixel at one weight (400), one colour; never a bracket or a word picked out in cyan. The brackets belong to the wordmark.
- Running text in Geist; years, figures, labels, tags and meta in Geist Mono (see the terminal voice below), always untracked.
- Separation by hairlines and changes of paper (`--color-paper-2` bands), never cards in cards.
- Terminal voice, by the owner's choice: nav links, chips, captions, tags and paper links in Geist Mono, lowercase and untracked; page titles as paths (`~/publications`), section heads behind a cyan `>`, paper links as `[pdf] [paper] [code]`, the search field as a `>` prompt. Never a fake window bar, never tracked capitals.
- Glow, by the owner's choice: a cyan halo (box-shadow or text-shadow mixed from `--color-accent`) on the name, the wordmark brackets, the primary button, the current trajectory step and the graph nodes. Never a cyan gradient.
- Behind every page, the living graph (`ParticleBackground`): pixel-square nodes, edges between neighbours, messages travelling along them, the pointer's neighbourhood lit; full strength on the home page, quieter elsewhere. A faint scanline field sits over everything.
- Every count on the site is computed from `src/data` (publications, projects, courses), never typed by hand.

## Controls
- Primary: cyan fill, `--color-accent-ink` text · pill · 48px (one per screen: Download CV)
- Secondary: transparent, `--color-rule-2` outline · pill · 48px; list controls (chips, paper links) 44px

## Motion
- Character: alive but quiet. The hero settles once; the trajectory edges draw once and its caption types once; the cursor after the hero sentence blinks five times and holds; sections reveal once through `SectionWrapper` (visible without script). Loops: the graph background, the dashed edge to the planned defence and the bouncing scroll chevron. The "pause motion" control (bottom right, remembered in localStorage) stops all of them; under reduced motion the graph is one still frame and every loop is off.

## Exports
`src/tokens.css` in this project, bridged to Tailwind 3 and shadcn/ui in `tailwind.config.ts` (`tok()` helper).
