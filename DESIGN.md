# Konovalova Portfolio — Design System

**Homepage:** `/index.html` (`prototype/index.html` is only a redirect). Value labels:

- **(v0)** means a value carried over unchanged from the prototype.
- **(v1)** means a value introduced or changed by the decisions of 2026-11-03.
- **(proposed)** means a concrete value chosen to implement a decision. It is not an explicit decision and must be checked live in Stage 3.

## Contents

How to use: read this table, run `grep -n '^##' DESIGN.md`, then read only the sections the task touches. **Always read §2.0 and §7.1.**

| § | Section | Purpose | Read when |
|---|---|---|---|
| 1 | Decisions log | D1–D7 and T1–T11: the decisions every rule implements | Unsure why a rule exists, or a change might conflict with a decision |
| 2.0 | Token block | Every CSS custom property with its value | **Always read** |
| 2.1 | Colors | Color usage rules and contrast table | Any color, text color, border or surface |
| 2.2 | Typography | Families, type scale, mono rules | Any text size, weight or font |
| 2.3 | Spacing, scale and grid | Root clamp, spacing steps, grid | Layout, spacing, responsive sizing |
| 2.4 | Radii, borders, shadows, blur, z-index | Shape and depth tokens | Corners, borders, shadows, glass, stacking |
| 2.5 | Motion | Easing, durations, stagger | Any transition or animation |
| 3 | Interaction states | Hover, focus, active, disabled, error, loading | Any interactive element |
| 4.1–4.16 | Shared components | Pill, eyebrow, tag, case card, rows, stats, header, band, contact modal, menu, footer, loader, hero, toolkit, project card, accordion | Touching that component |
| 4.17 | Case page | Case page layout and template | Any case page or `cases/_template/` |
| 4.18–4.22 | About, WIP notice, back to top, site chrome, content and voice | Page-level pieces, site-wide chrome and copy rules | About page, notices, `.totop`, header/footer across pages, any visible text |
| 5.1–5.6 | Effects rules | LiquidReveal, droplet cursor, FX config, reduced motion, touch, performance | Hero brush, cursor, effect constants, motion fallbacks |
| 5.7 | Digest scope | Design Digest case theme | Design Digest case only |
| 5.8 | GAAPT case theme | GAAPT case theme | GAAPT case only |
| 5.9 | NXP case theme | NXP case theme | NXP case only |
| 5.10 | TrashOut case theme | TrashOut case theme (Figma port) | TrashOut case only |
| 5.11 | Recruiting platform case theme | Recruiting platform case theme (Figma port) | Recruiting platform case only |
| 6 | Accessibility | A11y rules | Focus, dialogs, ARIA, keyboard |
| 7.1 | Open questions | Undecided values to flag, not pick | **Always read** |
| 8 | Stage 3 backlog — open debt | Known homepage gaps vs. v1 | Cleaning up the homepage, or before claiming it matches v1 |

History (old header, resolved v0 items, done backlog items, D7 history): [docs/DESIGN-history.md](docs/DESIGN-history.md).

---

## 1. Decisions log (2026-11-03)

| # | Area | Decision | Applied in |
|---|---|---|---|
| D1 | Accent | `--accent:#4f5bd5` stays the **only** spot accent. Uses: links, focus ring on light backgrounds, last word of the band. Holo colors (`#6fe3e1`, `#b9a7ff`, `#ffc7a3`) are **never** a text color, only backgrounds, gradients and effects. **Amended 2026-11-13:** `--holo-gradient` may fill **display titles** as background-clip text (case-card wordmarks §4.4, case intro `h1` §4.17), never body, labels or small text, and never a flat holo `color:`. | [§2.1](#21-colors), [§4.8](#48-band-research--design----ship) |
| D2 | Fonts | **Onest** is the primary family. **Geist Mono** (kept after the live check, 2026-11-05; Q1 closed) is for every small uppercase label (the `mono` style: eyebrow, header clock, case meta, form labels) and the stats digits (`stat`). Mono is never larger than 12px, except for the stats digits. Digits must not change width during count-up. | [§2.2](#22-typography) |
| D3 | Effects | Every effect stays. **LiquidReveal** in the hero (B/W → color). The **glass holo droplet cursor** works on every page, including the hero and case pages. In the hero the droplet sits **above** the brush, its diameter is **smaller than brushRadius 143**, and the revealed color shows through the glass. On touch / `pointer:coarse` and with `prefers-reduced-motion` there is no droplet and no brush; the hero shows a static B/W photo. | [§5](#5-effects-rules) |
| D4 | Loader | The `000→100` loader stays. **Note:** it was not visible during the review; find the cause in Stage 3. | [§4.12](#412-loader), backlog #27 |
| D5 | Band "I / Design / → / Ship" | The last word uses `--accent`. The words are temporary (placeholder; first word changed to "Research" on 2026-11-04). The pills are **static**: no hover, no cursor change, not links or buttons. | [§4.8](#48-band-research--design----ship) |
| D6 | Theme | There is no dark theme. The page background is always light; dark only appears as `--ink` blocks (hero, case cards, footer, menu, loader). The **light variant of the hero and header is removed** from the system. | [§2.1](#21-colors), [§4.7](#47-header-with-clock), [§4.13](#413-hero) |
| D7 | Contact modal (2026-11-04) | "Let's talk" opens a contact modal: Telegram and LinkedIn link pills, an "or send an email" divider, and a Name / Email / Message form sent via Web3Forms (§4.9; earlier Formspree/demo-mode history in [docs/DESIGN-history.md](docs/DESIGN-history.md#d7-original-row)). States are shown strictly one at a time. `--error:#b42318` is approved as the error color. | [§4.9](#49-contact-modal), [§2.1](#21-colors) |

The technical rules T1–T11 below implement the decisions and close the v0 inconsistencies. None of them overrides D1–D6.

| # | Rule | Section |
|---|---|---|
| T1 | Text on light uses `--text` / `--text-2` / `--text-3`. Hardcoded `#111` and `rgba(17,17,17,.4–.55)` are banned; `--muted` is retired. | [§2.1](#21-colors) |
| T2 | Text on `--ink` uses `--on-ink` / `--on-ink-2` / `--on-ink-3`. | [§2.1](#21-colors) |
| T3 | `--foreground` (text) and `--ink` (surfaces) stay separate tokens. | [§2.1](#21-colors) |
| T4 | Field borders and UI borders are ≥ 3:1 against their background. | [§2.4](#24-radii-borders-shadows-blur-z-index) |
| T5 | New tokens: `--on-ink*`, `--glass-*`, `--holo-gradient`, alpha line/surface tokens, shadows, blur, z-index, and `2rem` = `--r-card`. Effect constants live in one JS config object. | [§2](#2-tokens), [§5.3](#53-effect-config-object) |
| T6 | Motion: `--ease-spring` for every entrance; line/word curves only for text masks; list stagger 80ms; overlays 400ms; micro-hover 300ms; the default browser `ease` is banned. | [§2.5](#25-motion) |
| T7 | Spacing uses a `.25rem` step scale; `.6rem` becomes `.5rem`; component sizes never mix `vw` with `rem`. | [§2.3](#23-spacing-scale-and-grid) |
| T8 | The rem scale is continuous (`clamp`), and JS `grid()` is removed. | [§2.3](#23-spacing-scale-and-grid) |
| T9 | Every interactive component has hover (inside `hover:hover`), focus-visible (= hover + ring), active and disabled states, and fields have an error state. Send is disabled while sending. | [§3](#3-interaction-states) |
| T10 | Nav and modal manage focus (move in, trap, `Esc`, return). `aria-current` updates on navigation. The carousel is fully keyboard-operable. | [§6](#6-accessibility-rules) |
| T11 | With reduced motion, the stats panel shows final values immediately. | [§5.4](#54-reduced-motion) |

---

## 2. Tokens

### 2.0 Token block

Contrast ratios are WCAG 2.x, computed after alpha-compositing over the stated background. Abbreviations: W = `#ffffff`, S = `--surface #f1f0ee`, SS = `--surface-soft` over white (`#f8f8f6`), I = `--ink #0a0a0a`, G1/G2 = `--glass-rest`/`--glass-hover` over ink (`#222222` / `#3b3b3b`).

```css
:root {
  color-scheme: light;                                   /* D6: no dark theme */

  /* Surfaces (v0) */
  --background:#ffffff;
  --surface:#f1f0ee;
  --surface-2:#e3e2df;                                   /* pressed/hover of --surface controls */
  --surface-soft:rgba(241,240,238,.5);                   /* (v1) replaces .5/.6/.7 surface alphas */
  --ink:#0a0a0a;                                         /* dark blocks only (D6) */

  /* Text on light (v1, T1/T3) */
  --foreground:#111111;
  --text:var(--foreground);                              /* W 18.88 · S 16.58 · SS 17.76 */
  --text-2:rgba(17,17,17,.7);                            /* W 7.11 · S 6.66 · SS 6.90 — AA body */
  --text-3:rgba(17,17,17,.5);                            /* W 3.54 · S 3.46 · SS 3.52 — large/decorative only */

  /* Text on ink (v1, T2) */
  --on-ink:#ffffff;                                      /* I 19.80 · G1 15.91 · G2 11.20 */
  --on-ink-2:rgba(255,255,255,.7);                       /* I 9.76 · G1 8.47 · G2 6.42 — AA body */
  --on-ink-3:rgba(255,255,255,.5);                       /* I 5.29 · G1 4.98 · G2 4.13 — large/decorative only (≥3:1) */

  /* Lines and borders (v1, T4) */
  --line:#e6e5e2;                                        /* decorative dividers only: W 1.26, not a UI border */
  --line-on-ink:rgba(255,255,255,.1);                    /* decorative dividers on ink */
  --border-ctl:rgba(17,17,17,.5);                        /* field / control borders: W 3.54 · S 3.46 · SS 3.52 */
  --border-on-ink:rgba(255,255,255,.4);                  /* control borders on ink: I 3.77 */

  /* Accent and status */
  --accent:#4f5bd5;                                      /* W 5.54 · S 4.87 · SS 5.21 · I 3.57 (never text on ink) */
  --error:#b42318;                                       /* (v1, D7) W 6.57 · S 5.77 · SS 6.18 — field errors only, never decorative */

  /* Holo (D1: backgrounds, gradients, effects only — never text) */
  --holo-1:#6fe3e1; --holo-2:#b9a7ff; --holo-3:#ffc7a3;
  --holo-gradient:linear-gradient(135deg,var(--holo-1),var(--holo-2),var(--holo-3)); /* (v1) one angle, even stops */

  /* Glass (v1) — on ink / dark hero only */
  --glass-rest:rgba(255,255,255,.1);
  --glass-hover:rgba(255,255,255,.2);

  /* Focus (v1, T9) */
  --ring-light:var(--accent);                            /* W 5.54 · S 4.87 · SS 5.21 */
  --ring-ink:var(--on-ink);                              /* I 19.80 · G2 11.20 */

  /* Type (D2) */
  --font:"Onest", "Helvetica Neue", Arial, sans-serif;
  --font-mono:"Geist Mono", ui-monospace, Menlo, monospace;  /* (v1); the --t-* type tokens live in shared/type.css (§2.2) */

  /* Radii */
  --r-card:2rem;                                         /* also loader/hero/footer sheet corners (T5) */
  --r-card-sm:1.25rem;
  --r-ctl:.875rem;
  --r-pill:9999px;

  /* Shadows (v1 names, v0 values) */
  --shadow-sm:0 1px 2px rgba(0,0,0,.05);
  --shadow-panel:0 25px 50px -12px rgba(0,0,0,.25);
  --ring-hairline:0 0 0 1px;                             /* combine with a color: box-shadow: var(--ring-hairline) var(--line-on-ink) */

  /* Blur (v1 names, v0 values) */
  --blur-ctl:blur(4px);
  --blur-card:blur(12px);
  --blur-overlay:blur(16px);
  --blur-lens:blur(1.4px) saturate(1.8);

  /* Z-index (v1 names, v0 values) */
  --z-bg:0; --z-decor:1; --z-raised:10; --z-content:20; --z-header:50;
  --hdr-h:5.25rem;                                       /* (2026-11-28) sticky header height: 84px; 5.75rem (92px) at 640–1023; §4.7 */
  --z-lens:99; --z-cursor:100; --z-modal:110; --z-nav:115; --z-loader:120; --z-skip:130;

  /* Motion (T6) */
  --ease-spring:cubic-bezier(.22,1,.36,1);               /* every entrance and overlay */
  --ease-line:cubic-bezier(.215,.61,.355,1);             /* text line masks only */
  --ease-word:cubic-bezier(.165,.84,.44,1);              /* text word masks only */
  --ease-hover:cubic-bezier(.2,.8,.2,1);                 /* hover / focus / active and color changes */
  --dur-micro:300ms;                                     /* micro-hover, color, field focus */
  --dur-surface:450ms;                                   /* (v0) card/row hover — see §7 Q6 */
  --dur-item:500ms;                                      /* carousel item swap */
  --dur-overlay:400ms;                                   /* modal, menu, panel */
  --dur-exit:600ms;                                      /* loader content */
  --dur-word:700ms;
  --dur-reveal:800ms;                                    /* .rv, loader sheet */
  --dur-line:900ms;
  --stagger-list:80ms;                                   /* (v1) every list */
  --stagger-line:120ms;                                  /* (proposed) heading lines — see §7 Q7 */
  --stagger-word:35ms;
}
```

Retired in v1: `--muted` (replaced by `--text-2`/`--text-3`), `--hero-to` (the hero is an `--ink` block, D6), and every hardcoded `#111`, `#fff`, `rgba(17,17,17,…)`, `rgba(255,255,255,…)`, `rgba(230,229,226,…)` and `rgba(241,240,238,…)` in component CSS.

### 2.1 Colors

#### Rules
- **Page:** always `--background` (light). Dark only as `--ink` blocks: hero, case cards, footer, menu, loader (D6). The stats panel is also `--ink` in v0 but is not in D6's list ([§7 Q10](#71-open-questions)).
- **Text on light (T1):**
  - `--text`: primary text.
  - `--text-2`: all small secondary text, including captions, labels and meta. Previous `.45`–`.6` uses move up to `--text-2`.
  - `--text-3`: only for text ≥ 24px (or ≥ 18.66px bold) and decorative glyphs (e.g. the big globe icon, Toolkit icons).
- **Text on ink (T2):**
  - `--on-ink`: headings and primary text.
  - `--on-ink-2`: body, meta and links.
  - `--on-ink-3`: large or decorative only.
- **Separate tokens (T3):** `--foreground` is a text color and `--ink` is a surface color. They are never swapped.
- **Accent (D1):**

  | Use | Rule | Contrast |
  |---|---|---|
  | Links on light | Text color | W 5.54 · S 4.87 |
  | Focus ring on light | Ring color | — |
  | Band last word | Text color | SS 5.21 |

  Any other existing accent use (`.soc.a` background, `.mh .k` dot) is an open question ([§7 Q2](#71-open-questions)). The accent is never text on `--ink` (3.57:1); links on ink use `--on-ink-2` → `--on-ink` on hover/focus.
- **Holo (D1):** only `--holo-gradient`, holo backgrounds and effects (droplet, LiquidReveal). Never `color:` on text. Holo-tinted icons are an open question ([§7 Q3](#71-open-questions)).
- **Holo as text fill (2026-11-13):** allowed only for display titles, the case-card wordmark (§4.4) and the case intro `h1` (§4.17), as `--holo-gradient` with `background-clip:text`, on `--ink`. Never for body, labels or anything below `t-h1`. Every such title: a solid `--on-ink` fallback where `background-clip:text` is unsupported, `CanvasText` under `forced-colors`, and bottom padding (`.12`–`.15em`, cancelled by an equal negative margin) so descenders stay inside the clipped background. Contrast on `--ink` at the darkest stop (`--holo-2` `#b9a7ff`): 9.46:1; `--holo-1` 12.96:1, `--holo-3` 13.15:1 (minimum along the whole gradient: 9.46:1).
- **Glass:** `--glass-rest` / `--glass-hover` only on ink or the dark hero. There is no light glass in v1, because the light header was removed (D6).

#### Contrast of v1 color tokens

| Token | Background | Ratio | Target | Pass |
|---|---|---|---|---|
| `--text` | W / S / SS | 18.88 / 16.58 / 17.76 | 4.5 | ✅ |
| `--text-2` | W / S / SS | 7.11 / 6.66 / 6.90 | 4.5 | ✅ |
| `--text-3` | W / S / SS | 3.54 / 3.46 / 3.52 | 3.0 | ✅ (large/decor only) |
| `--on-ink` | I / G1 / G2 | 19.80 / 15.91 / 11.20 | 4.5 | ✅ |
| `--on-ink-2` | I / G1 / G2 | 9.76 / 8.47 / 6.42 | 4.5 | ✅ |
| `--on-ink-3` | I / G1 / G2 | 5.29 / 4.98 / 4.13 | 3.0 | ✅ |
| `--border-ctl` | W / S / SS | 3.54 / 3.46 / 3.52 | 3.0 | ✅ |
| `--border-on-ink` | I | 3.77 | 3.0 | ✅ |
| `--accent` (text, ring) | W / S / SS | 5.54 / 4.87 / 5.21 | 4.5 / 3.0 | ✅ |
| `--accent` | I | 3.57 | — | ⛔ not used on ink |
| `--ring-ink` | I / G2 | 19.80 / 11.20 | 3.0 | ✅ |
| `--error` | W / S / SS | 6.57 / 5.77 / 6.18 | 4.5 | ✅ |
| `--line` | W | 1.26 | — | decorative only, never a control border |
| `--text` on holo stops | `#6fe3e1` / `#b9a7ff` / `#ffc7a3` | 12.36 / 9.02 / 12.54 | 4.5 | ✅ (text on gradient, D1-compliant) |

Not computable from tokens: any text over the hero photo. This needs a visual check (backlog #28).

### 2.2 Typography

**v1 scale, approved by Liza on 2026-11-05.** Twelve styles in `shared/type.css`: per style the tokens `--t-<name>-size` / `-w` / `-lh` / `-ls` and the class `.t-<name>`. The homepage and every case page link it before `shared/components.css`.

**Rules**
- **Text uses `.t-*` classes or `--t-*` tokens only.** Markup takes the class; a shared component (`.pill`, §4.1) reads the tokens in its own rule. **No new sizes without adding a row here first.**
- **Small + uppercase = mono; sentence case = Onest.** Every small uppercase label is `.t-mono`; no Onest text is uppercase.
- Sizes are rem with steps at 640 / 768. The root `clamp` (T8, §2.3) makes rem fluid above 1920px; text sizes never use `vw` (T7).
- **Not in the scale** (component styles, kept as they are): the watermark (`.wm`, `.fwm`, §4.11, §4.13); the logo (`.logo`, `1.125rem`/600/`-.01em`, also `.fcols .b` and `#nav .tb .b`; the loader brand is the same logo at `1.875rem`, §4.12); icon sizes set with `font-size` (`.ico`, `.globe .big`, `.tile`, `.bd`, `.badge`, `.ar`, `.ok .bdg`, `.stars`).
- Case body text under a case scope follows §4.17 "Case fonts", not this table.

**Families (D2)**
- `--font` Onest 400 / 500 / 600; 700 only for `display`. The homepage requests 400–700, case pages 400–600.
- `--font-mono` Geist Mono 500 (`mono`) and 600 (`stat`, homepage only).
- **Stable digits:** `.t-stat` and `.t-mono` set `tabular-nums`, so the clock and the count-up never change width per digit. `.sg .n` is a block in a fixed grid cell, so count-up never reflows the layout.

**Scale**

| Name | Font | Size 1440 / 375 (px) | rem: base → 640 → 768 | Weight | LH | Tracking | Use |
|---|---|---|---|---|---|---|---|
| `display` | Onest | 72 / 48 | `3` → `3.75` → `4.5` | 700 | 1 | `-.04em` | work-card marks (`.wc .mark span`, holo gradient text) |
| `stat` | Geist Mono, tabular | 72 / 48 | `3` → `3.75` → `4.5` | 600 | 1 | `-.02em` | stat digits `.sg .n` |
| `h1` | Onest | 60 / 36 | `2.25` → `3` → `3.75` | 600 | 1 | `-.02em` | hero h1, footer CTA, case title, menu links |
| `h2` | Onest | 48 / 36 | `2.25` → `3` | 600 | 1 | `-.02em` | section headings |
| `h3` | Onest | 36 / 30 | `1.875` → — → `2.25` | 500 | 1.1 | `-.01em` | service rows, band, stats heading |
| `h4` | Onest | 30 / 24 | `1.5` → `1.875` | 500 | 1.3 | `-.01em` | work-card titles, About statement, "Other projects", modal title, case end "All work" / next case |
| `h5` | Onest | 24 / 24 | `1.5` | 500 | 1.3 | `-.01em` | Other projects cards, modal result ("Message sent", "Couldn't send") |
| `body` | Onest | 16 | `1` | 400 | 1.5 | 0 | paragraphs, case text (service panels, case summary and context), menu index |
| `body-sm` | Onest | 14 | `.875` | 400 | 1.5 | 0 | card descriptions, tags and fact chips, stat captions, About note and toolkit, footer text and lists, loader line, form fields |
| `label` | Onest | 14 | `.875` | 500 | 1.25 | 0 | buttons, pills, nav, links, rating, row index, carousel title, skip links, socials |
| `caption` | Onest | 12 | `.75` | 400 | 1.4 | 0 | legal, header chip, form note and field errors |
| `mono` | Geist Mono, uppercase, tabular | 12 | `.75` | 500 | 1.25 | `.025em` | eyebrow, clock, case meta, form labels, fact-chip labels, hero status bar, footer column heads, menu meta and buttons, loader counter, carousel kicker, "Next case" |

### 2.3 Spacing, scale and grid

**Root scale (T8).** Live on the homepage and every case page since 2026-11-05 (backlog #18), so `1rem` is the same px on both. It replaced the four `vw` media queries and the JS `grid()`:

```css
html{font-size:clamp(16px, calc(5.3333px + .5555vw), 21.3333px)}
```

- Below 1920px the rem is a constant `16px`. At 1920px it is exactly `16px`. Above that it grows continuously with the same slope as the v0 `grid()` (`k=.6666`), capped at `21.3333px` (reached at 2880px; the cap is proposed). There are no jumps at any breakpoint.
- Responsive sizing below 1920 comes only from the component breakpoints (`640 / 768 / 1024`).
- **Why:** CSS covers the behaviour, so `grid()` is deleted (backlog #18).

**Spacing scale (T7).** Steps of `.25rem`. Values in use: `.25 .375 .5 .75 1 1.25 1.5 1.75 2 2.5 3 3.5 4 5 6 7 9rem`.
- `.375rem` is allowed only for dot/icon micro-geometry.
- `.6rem` (`#loader .brand` gap) becomes `.5rem`.

**No mixed units (T7).** Component sizes never combine `vw` with `rem` (no `min(13rem,16vw)`, no `min(22rem,72vw)`). Use rem with breakpoints; the continuous rem handles the rest.

**Unchanged (v0):**
- **Container:** `.shell` max `88rem`, side padding `max(1.25rem, env(safe-area-inset-*))`, `2rem` at ≥640.
- **Hero grid:** 12 columns at ≥1024, `gap:2.5rem`, left span 7, right span 5.
- **Section rhythm:**
  - `.about` `5rem` / `7rem`
  - `.sec` `2.5rem 5rem` / bottom `7rem`
  - `.band` `2.5rem`
  - footer top `5rem` / `6rem`, bottom `2.5rem`
- **Grids:**

  | Grid | Columns | Gap |
  |---|---|---|
  | `.cards` | 1 → 2 (768) | `1.5rem` |
  | `.sg` | 2 → 4 (1024) | col `2rem`, row `3rem` |
  | `.fcols` | 1 → 2 → 4 | `3rem` |

### 2.4 Radii, borders, shadows, blur, z-index

- **Radii:**

  | Token | Used by |
  |---|---|
  | `--r-card` | `.wc`, `.stats`, `.panel`, and the sheet corners of the loader (`0 0 var(--r-card) var(--r-card)`), hero (same) and footer (`var(--r-card) var(--r-card) 0 0`) |
  | `--r-card-sm` | `.hcard`, `.srow` |
  | `--r-ctl` | Chips, menu buttons, fields, tiles |
  | `--r-pill` | Pills, round buttons, dots, tags |

- **Borders (T4):** always `1px solid`.

  | Kind | On light | On ink |
  |---|---|---|
  | Interactive or field border | `--border-ctl` | `--border-on-ink` |
  | Divider (decorative) | `--line` | `--line-on-ink` |
  | Non-interactive outline (tags, `.eb-pill`) | `--line` | `--line-on-ink` |

  Tags and `.eb-pill` are not UI components, so the 3:1 rule does not apply to them.
- **Shadows:**
  - `.panel`: `var(--shadow-panel), var(--ring-hairline) var(--line)`
  - `.hcard`: `var(--ring-hairline) var(--line-on-ink)` (dark hero only, D6)
  - Ring on `.wc` / `.badge`: `var(--ring-hairline) var(--line-on-ink)`
  - `--shadow-sm` is kept for light cards if one appears; no current light card uses it.
- **Blur:**

  | Token | Used by |
  |---|---|
  | `--blur-ctl` | Chip, menu button |
  | `--blur-card` | `.hcard` |
  | `--blur-overlay` | Modal scrim |
  | `--blur-lens` | `#lens` |

- **Z-index:** only the `--z-*` tokens. Stack from bottom to top:

  | Token | Layer |
  |---|---|
  | `--z-bg` | Hero image and brush canvas |
  | `--z-decor` | Vignette, watermark |
  | `--z-raised` | Footer content |
  | `--z-content` | Hero content |
  | `--z-header` | Header |
  | `--z-lens` | Lens |
  | `--z-cursor` | Droplet canvas; above the brush canvas (D3) |
  | `--z-modal` | Modal |
  | `--z-nav` | Menu |
  | `--z-loader` | Loader |
  | `--z-skip` | Skip link |

### 2.5 Motion

**Easing (T6)**

| Token | Use |
|---|---|
| `--ease-spring` | **Every entrance and exit:** `.rv`, loader, carousel items, nav links, overlays, panel |
| `--ease-line` | Only `.ln>span` (line mask) |
| `--ease-word` | Only `.w` (word mask) |
| `--ease-hover` | Hover, focus-visible, active, and color/opacity/background changes |
| browser `ease` / `ease-out` / `linear` | **Banned.** Every `transition` names one of the four tokens. Single exception: the continuous rotation of a loading spinner (contact modal Send) uses `linear` |

**Durations**

| Token | Value | Use |
|---|---|---|
| `--dur-micro` | 300ms | **All micro-hovers** (pill, logo, pnav, soc, `.al`, badge, arrows), color changes, field focus |
| `--dur-overlay` | 400ms | Modal fade, menu fade, panel slide, nav-link entrance (T6) |
| `--dur-surface` | 450ms | `.wc` lift, `.srow` background/padding (open: [§7 Q6](#71-open-questions)) |
| `--dur-item` | 500ms | Carousel item |
| `--dur-exit` | 600ms | Loader content |
| `--dur-word` / `--dur-reveal` / `--dur-line` | 700 / 800 / 900ms | Word mask, reveal and loader sheet, line mask |

**Stagger**
- `--stagger-list:80ms` for every list: case cards, stats, services, band, nav overlay links, footer columns.
- Heading lines use `--stagger-line:120ms` (proposed).
- Words use `--stagger-word:35ms`.
- The hero intro sequence keeps its v0 choreography (`150 → 900ms`). It is a sequence, not a list.

**Reveal offsets** keep the v0 `--y` values (`-14px` … `48px`). **JS timings** are in the config object ([§5.3](#53-effect-config-object)).

---

## 3. Interaction states

These rules apply to **every** interactive component (T9). Component sections only list deviations.

| State | Rule |
|---|---|
| **Hover** | Only inside `@media (hover:hover)`. Duration `--dur-micro` (micro) or `--dur-surface` (cards/rows); easing `--ease-hover`. |
| **Focus-visible** | Repeats the hover visual (same transform, background and color) **plus** a ring: `outline:2px solid var(--ring-light)` on light, `var(--ring-ink)` on ink/dark hero; `outline-offset:2px`. Never `outline:none` without this replacement. |
| **Active** | Pills and round buttons: `transform:scale(.98)` (proposed). Rows and cards keep the hover visual. Duration `--dur-micro`. |
| **Disabled** | `disabled` attribute (or `aria-disabled="true"` on links), `opacity:.4` (proposed), `cursor:not-allowed`, no hover/active response. Exempt from contrast rules. |
| **Error (fields)** | Border `--error`. Message below the field at `.75rem`/500 in `--error`. `aria-invalid="true"` + `aria-describedby` pointing at the message. |
| **Loading** | Button text changes to "Sending…" **and** the button is `disabled` until the request settles. |
| **Non-interactive** | No hover, no `cursor:pointer`, no `data-holo` (e.g. band pills, tags). |

---

## 4. Components

Tokens refer to §2. Where a component's v0 values are unchanged, the section does not repeat them; `DESIGN.md` v0 is in git history (`f2c53c5`).

### 4.1 Pill button `.pill`
- **Variants:**

  | Variant | On light | On ink |
  |---|---|---|
  | `dark` | `--ink` bg / `--on-ink` | `--on-ink` bg / `--ink` text |
  | `light` | `--surface` bg / `--text` | — |
  | `outline` | `--border-ctl` | `--border-on-ink` |
  | `arrow` | adds the `.bd` badge | adds the `.bd` badge |

- **Spec:** `--r-pill`, `label` type (§2.2, via the `--t-label-*` tokens), padding `.875rem 1.75rem`.
- **Source (2026-11-05):** one file, `shared/components.css`, linked from `prototype/index.html` and every case page (§4.17), so the contact button "Start a conversation" (`.pill.light.arrow`) is the same component on both. It carries the homepage values as they render today: the transform transition stays `.35s` (v0) until backlog #16 moves it to `--dur-micro`, and the §3 focus-visible / active states are still missing on the homepage (backlog #20). Change the pill only in that file, and check the homepage and a case page together.
- **States:**

  | State | Behaviour |
  |---|---|
  | Hover / focus | `scale(1.04)` + arrow nudge |
  | Active | `scale(.98)` |
  | Disabled | Per §3 |
  | Loading | Per §3 |

  Durations: `--dur-micro`.

- **Arrow badge (2026-11-27).** Every arrow in a round `.bd` badge (hero "Let's talk", "About me", footer and menu "Start a conversation", case/About end-block contact button, About contact links, modal Telegram / LinkedIn / Send) uses the case-card badge motion (§4.4): on hover and focus-visible the **badge** turns `rotate(45deg) scale(1.08)`, `--dur-micro`, `--ease-hover`. It replaces the old icon nudge (`translateX(3px)` / `translate(2px,-2px)` on the icon). Not on a disabled pill (Send while sending). **Reduced motion:** no rotation (the rule sits inside `prefers-reduced-motion:no-preference`). One rule in `shared/components.css`; the case card keeps its own `.wc .badge` rule with the same values. **Icon (2026-11-27, v2): round badges use the sprite's ↗ (`#i-ur`, class `ico ur`) only**, the case-card icon, so the rotation ends pointing right everywhere; "Let's talk" and "About me" moved from → to ↗. **Text-link arrows** outside a round badge (`.cl` "<Case> case study →", "This portfolio, built in code →", `.cend-next` "Next case →", `.back` "← All work") keep →/← and their `translateX` nudge; they never rotate. Directional controls (carousel prev/next, back-to-top) are not arrow badges and keep their own icons.
- **Contact pill width (2026-11-27).** "Start a conversation" is **never full width**. Where it shares a row (desktop footer CTA, end block from 1024, menu bottom row when it fits) it sits at the row's end. Where it can't (footer CTA and end block below 1024, menu bottom row at ≈ 390px and narrower) it wraps **below, left-aligned, at content width**: the column containers use `align-items:flex-start`, and the menu row drops `margin-left:auto`. Applies on every page.

### 4.2 Eyebrow `.eyebrow`
- **Spec:** `.t-mono` (Geist Mono 12px/500, uppercase, `.025em`), `--text-2` with a `.375rem` dot in `--text-3`. On ink: `--on-ink-2` with an `--on-ink-3` dot.
- **Variants:** `.eb-pill` (outline `--line`). Modal `.mh .k` (dot color: [§7 Q2](#71-open-questions)).
- **States:** Static.

### 4.3 Tag `.tags span`
- **Spec:** on ink, `1px solid var(--line-on-ink)`, `--r-pill`, `.5rem 1rem`, `.t-body-sm` (set on the `.tags` container), `--on-ink-2`.
- **States:** Static, non-interactive.

### 4.4 Case card `.wc`
- **Spec:**
  - `--ink`, `--r-card`, ring `--line-on-ink`
  - Meta row `.t-mono`, `--on-ink-2`. Mark `.t-display`, title `.t-h4`, description `.t-body-sm`. Content: role, dates, platform (D2)
  - Wordmark uses `--holo-gradient` as background-clip text. That is a gradient fill, allowed by D1 (display title, see the 2026-11-13 amendment)
  - Descenders (2026-11-13): `.t-display` has line-height `1`, which cut the "g" of "Digest" out of the clipped background. The wordmark has `padding-bottom:.15em; margin-bottom:-.15em`: the background reaches the descender, the text does not move
  - Description in `--on-ink-2`
- **States:**

  | State | Behaviour |
  |---|---|
  | Hover / focus | `translateY(-8px) scale(1.012)` (`--dur-surface`); badge `rotate(45deg) scale(1.08)` (`--dur-micro`, was `.4s` until 2026-11-27; no rotation under reduced motion). The reference motion for every arrow badge (§4.1) |
  | Focus ring | `--ring-ink` |
  | Active | Hover visual |
  | Disabled | n/a (always a link) |

- **Droplet:** `data-holo="lg"` (magnet).

### 4.5 List row `.srow`
- **Status:** Since 2026-11-04 the "What I do best" rows are disclosure buttons, specified in [§4.16 Accordion row](#416-accordion-row-acc--srow). The rows no longer link anywhere and no longer show an inline description or an arrow; the description moved into the expanded panel.
- **Shared spec (still valid, used by §4.16):**
  - Index `.ix` `.t-label` in `--text-2`
  - Title `.st` `.t-h3`
  - Divider `--line` between rows (`border-top`, none on the first)
  - `--r-card-sm`, padding `1.5rem` (`2rem` block at ≥640)
  - Hover / focus: `--surface` bg + padding shift (`--dur-surface`); focus ring `--ring-light`

### 4.6 Numbers panel `.stats`
- **Spec:**
  - `--ink` block (pending [§7 Q10](#71-open-questions))
  - Heading `.t-h3`; digits `.sg .n` `.t-stat` (Geist Mono 600, tabular, D2); captions `.t-body-sm`
  - Captions in `--on-ink-2`
- **Motion:** Scroll-linked count-up. Under reduced motion the final values show immediately (T11).
- **Droplet:** `data-read` (radius 5).

### 4.7 Header with clock
- **Variant:** **Single variant only** (on ink / dark hero). The light variant is removed (D6).
- **Spec:**
  - Logo icon: [§7 Q3](#71-open-questions)
  - `.pnav`: `--on-ink-2` → `--on-ink` for `aria-current` and hover/focus
  - `.chip` and `.menu-btn`: `--glass-rest` bg, `--border-on-ink` border, `--blur-ctl`
  - Chip `.t-caption`; clock `.chip .t` / `.chip .dt` `.t-mono` (tabular); nav `.t-label`; menu button `.t-mono`
- **States:**

  | State | Behaviour |
  |---|---|
  | Hover / focus (`.menu-btn`) | `--glass-hover` |
  | Hover / focus (logo) | `scale(1.04)` |
  | Hover / focus (pnav) | `translateY(-2px)` + `--on-ink` |
  | Focus ring | `--ring-ink` |
  | Active | `scale(.98)` on `.menu-btn` |

- **`aria-current`:** updates to the section in view and on nav click (T10).
- **Burger (2026-11-27, homepage):** `.menu-btn` is **icon-only** (`#i-menu`, `1rem`; `aria-label="Open menu"`, `aria-haspopup="dialog"`), a `2.75rem` square (44px tap target, the `.totop` size, §4.20) with the existing glass styles. It shows **exactly where `.pnav` is hidden: below 1024px**, and is `display:none` from 1024, where the inline nav takes over. It opens the existing menu overlay (§4.10). The Kyiv time chip is unchanged (from 768). Case pages and About get the same burger and menu from the case shell (§4.17).
- **Sticky (2026-11-28, every page):** `header.top` is `position:sticky; top:0` on the homepage, About, every case page and the template, at all widths. Same look as before (logo, nav, Kyiv time chip, burger); no blur on the bar, no hide-on-scroll, no shrink.
  - **Placement:** a direct child of `body` (sticky only lasts as long as its parent, so on the case shell it sits *before* the `.ink.case-hero` sheet, not inside it, with class `ink`).
  - **Background:** solid `--ink` (`.ink` on the case shell, `background:var(--ink)` on the homepage), so it stays readable over light and dark case bodies.
  - **Height:** `--hdr-h` (§2.0): `5.25rem` (84px) below 640 and from 1024, `5.75rem` (92px) at 640–1023, set as `min-height` on `header.top .shell`, so the bar is exactly that tall (at ≥1024 it was 82.8px; +1.2px).
  - **z-index:** `--z-header` (50): above every case layer (`--z-bg` … `--z-content`, demos and iframes, NXP's fixed cube). Above it stay the cursor lens/droplet (99/100), the contact modal (110), the menu `#nav` (115), the loader (120) and the skip link (130). The back-to-top button shares 50 and never overlaps it.
  - **Offsets:** `html{scroll-padding-top:var(--hdr-h)}` on every page, so hash jumps (`#works`, `#case-end`, back links) land below the bar. The homepage `go()` (Lenis or native) subtracts the header's height. Sticky elements inside pages add the header: `--cb-sticky-top` = `--hdr-h + 2rem` (§4.17); `.cb-section` `scroll-margin-top` is `2rem` on top of the scroll padding.
  - **Homepage:** the bar has `margin-bottom:calc(-1 * var(--hdr-h))`, so the hero still starts at the page top underneath it (as when the header was `absolute`). The reveal (`.rv`, `--y:-14px`) is unchanged: it only animates `transform`/`opacity`, which do not affect stickiness, and reduced motion shows it at rest (§5.4).
  - **Homepage: transparent over the hero, solid after (2026-11-28).** Over the hero the bar is `background-color:transparent`, as before the sticky change. `header.top.is-solid` gives it the solid `--ink` bar of the case pages (same token, height and content). The class is set by an `IntersectionObserver` (no scroll listener) on a 1px sentinel `#heroEnd` (`.hero-end`, `position:absolute; bottom:var(--hdr-h)` inside `#home`): solid while the sentinel is above the viewport top (not intersecting and `boundingClientRect.top` < `rootBounds.top`), that is once the hero's bottom edge has passed the header's bottom edge; transparent again when you scroll back. Without `IntersectionObserver` the bar is solid. Transition: `background-color var(--dur-micro) var(--ease-hover)` (300ms), added to the `.rv` list (`opacity`/`transform` keep their `--d` delay, the colour has none); reduced motion switches instantly (the global `transition:none`). Other pages are solid from the top.
  - **Contrast** (worst photo pixel behind each glyph box, hero `.vig` composited; solid = on `--ink`). 1440: logo 18.7 / 19.8, nav (`.8` opacity) ≥10.8 / 12.6, chip time 11.1 / 15.8, chip date 6.9 / 9.4, chip label 6.3 / 8.4. 390: logo 16.5 / 19.8, burger icon 10.8 / 15.8. The chip label was `rgba(255,255,255,.5)`, 4.07:1 over the photo; the hero's own overlay (`.vig` top stop, `rgba(0,0,0,.28)`) reaches only 4.24–4.41 behind it, so the label is now `--on-ink-2`, the same as the case-page chip (no new colour).
- **Items (2026-11-13):** Home · Work · About · Contact, on the homepage, every case page and the About page. Approach and Numbers are no longer nav items (their homepage sections stay). Home and Work scroll the homepage (`data-go` there; elsewhere Home links to the site root with no hash and Work to `#works`; a visit to `/#home` drops the hash on load, 2026-11-27); **About is a link to `about/`**; Contact opens the contact modal (§4.9), via `#contact` on the site root (`../#contact`, `../../#contact`) from other pages. All links are clean directory URLs (§4.21). On the homepage the About `a` takes the `.pnav` button styles.

### 4.8 Band "Research / Design / → / Ship" (removed 2026-12-17)
**Removed from the homepage on 2026-12-17** (Liza, after portfolio feedback: it read as buttons and added nothing). The notes below are history only
- **Status:** Placeholder words (D5). The first word changed from "I" to "Research" on 2026-11-04.
- **Fills:**

  | Pill | Fill | Text |
  |---|---|---|
  | `Research` | `--surface` | `--text` |
  | `Design` | `--holo-gradient` | `--text` |
  | `→` | `--ink` | `--on-ink` |
  | Last word (`Ship`) | `--surface-soft` | **`--accent`**, 5.21:1 on SS |

- **Static (D5):** no hover, no `cursor:pointer`, no `data-holo`, not links or buttons (plain `li > div`). The droplet shows its default size over the band.
- **Motion:** Entrance stagger `--stagger-list` (80ms), `--ease-spring`.

### 4.9 Contact modal
Opened by every `[data-contact]` trigger ("Let's talk", "Contact", "Start a conversation"). D7. **The modal lives on the homepage only.** The About page, every case page (end block, header Contact, menu "Start a conversation" and Contact) link to the site root with `#contact` (`../#contact`, `../../#contact`); the homepage opens the modal once the loader is done when the hash is `#contact`. So the form behaves identically from every entry point.

- **Layout (top to bottom):**
  - Eyebrow `.mh .k` "Let's talk" + title `h2#mtitle`
  - `.mlinks`: two `.pill.light.arrow` links, **Telegram** and **LinkedIn**. They open in a new tab (`target="_blank" rel="noopener noreferrer"`) and carry a visually hidden "(opens in a new tab)". Grid `repeat(auto-fit,minmax(9rem,1fr))`, gap `.75rem`
  - Divider `.or` "or send an email": `.t-mono`, `--text-2`, lines `--line`
  - Form: Name, Email, Message, plus the honeypot checkbox `botcheck` (inside the off-screen `.hp`, `tabindex="-1"`, `aria-hidden`)
  - Inline send error `p#ferr` (hidden unless `error`), directly above the footer
  - Footer `.fb`: note "Goes straight to my inbox." (`--text-2`) + Send `.pill.dark.arrow`
- **Spec:**
  - Scrim `rgba(17,17,17,.3)` + `--blur-overlay`. The scrim color is not a text color, so T1 does not apply; it is kept (v0)
  - Panel `--background`, `--r-card`, shadow per §2.4, max `32rem`; `max-height:calc(100dvh - 2rem)` with internal scroll on small screens
  - Fields: `--surface-soft` bg, `1px` `--border-ctl` border (3.52:1 on SS), `--r-ctl`, text `--text`
  - Kicker `.mh .k` and labels `.t-mono` in `--text-2`; title `.t-h4`; fields `.t-body-sm`; errors and the form note `.t-caption`; result headings `.t-h5` with `.t-body-sm` text
- **Transport (2026-11-27): Web3Forms.** `FORM_ENDPOINT` = `https://api.web3forms.com/submit` and `FORM_KEY` (the access key, public by design) at the top of the homepage script.
  - `POST` JSON (`Content-Type` and `Accept: application/json`): `access_key`, `name`, `email`, `message` (trimmed), `subject` "Portfolio: message from {name}", `from_name` "konovalova.store", `botcheck`.
  - **Success only when the JSON response has `success:true`.** Anything else (non-JSON, `success:false`, HTTP error, network failure, 15s timeout via `AbortController`) is the error state.
  - The recipient is set in the Web3Forms dashboard (allowed domains too; `localhost` must be allowed there for local tests).
  - A ticked honeypot skips sending and shows success.
  - No demo mode and no demo wording: the `?formstate=error` switch and both "Demo mode" notes are removed.
- **States** (strictly one at a time, `mstate` = `idle | invalid | sending | success | error`):

  | State | View | What the user sees | a11y |
  |---|---|---|---|
  | idle | form | Empty or kept values, no errors; Send enabled | — |
  | invalid | form | Errors under the failing fields, borders `--error`; focus on the first failing field | `aria-invalid`, `aria-describedby`; live: "N fields need attention." |
  | sending | form | Send `disabled` + `aria-busy`, label "Sending…", spinner replaces the arrow; fields `disabled` at opacity `.6`; no error text | live: "Sending your message…" |
  | success | `#mok` | Badge (`--ink`), "Message sent", confirmation that it reached the inbox, Close. Form is cleared | Focus on the heading; live: "Message sent." |
  | error | form | **Inline** `p#ferr.t-body-sm` in `--error` above Send: "Couldn't send. Please write me on Telegram or email." with both words as links (underlined, same colour; Telegram opens in a new tab, email is `mailto:`). Fields re-enabled, values kept; Send enabled again, so sending again is the retry. Replaces the old `#merr` view (removed 2026-11-27) | Focus on the message (`tabindex="-1"`, no ring on programmatic focus); live: "Couldn't send. Please write me on Telegram or email." |

- **Validation:**

  | Field | Rule | Message |
  |---|---|---|
  | Name | Required (trimmed) | "Please enter your name." |
  | Email | Required + `name@domain.tld` | "Please enter your email." / "Enter a valid email, like name@company.com." |
  | Message | Required, ≥ 10 characters (trimmed) | "Please write a message." / "Your message is too short: at least 10 characters." |

  - Checked on **blur** once the field has been edited, and on **submit** (all fields).
  - While a field is invalid, typing re-checks it and clears the error as soon as it passes.
- **Transitions:**
  - Error → Send again → sending (kept values) → success or error.
  - Closing keeps values unless the last state was success.
  - Reopening after success or error starts in idle.
- **Motion:**
  - Fade and panel slide `--dur-overlay` (400ms), `--ease-spring`. View switches are instant.
  - The spinner is `.8s linear` (the §2.5 exception); under reduced motion it is static, and the "Sending…" label carries the state.
- **Interaction:**
  - Pills follow §4.1 (hover/focus `scale(1.04)`, active `scale(.98)`).
  - Disabled Send does not scale.
  - `.mx` close: hover/focus `--surface-2` + `--text`.
- **Focus (§6):**
  - On open, focus goes to Name (or the title while sending). `#main`, header and footer become `inert`
  - Tab and Shift+Tab are trapped in the panel
  - `Esc`, the scrim click and `.mx` close it
  - Focus returns to the opener; the menu button if the opener was inside the menu

### 4.10 Fullscreen menu
- **Spec:**
  - `--ink`
  - Index `small` in `--on-ink-3` (decorative number) → `--on-ink` on hover/focus. Holo is never used as text (D1)
  - Label `--on-ink-2` → `--on-ink`
  - `.xbtn`: `--border-on-ink`
  - Bottom bar `--on-ink-2`, divider `--line-on-ink`
  - Type: links `.t-h1` with the index `small` in `.t-body`; `.xbtn`, the bottom bar and its button `.t-mono`
  - Items (2026-11-13): 01 Home · 02 Work · 03 About (a link to `about/`) · 04 Contact, as in §4.7
  - Rows (2026-11-13): every row is a `.shell` at `width:100%` (in the overlay's flex column, `.shell`'s auto margins otherwise shrink a row to its content and centre it). **Top row:** logo "Konovalova" left, `.xbtn` Close right, `space-between`, the page's side gutter. **Bottom row:** "Kyiv time — <clock>" (`.t-mono`, `--on-ink-2`) left and the homepage's white contact pill (`.pill.light.arrow` "Start a conversation" with the `↗` badge, §4.1; opens the contact modal) right, `space-between`, `flex-wrap` with gap `.75rem 1rem`, so the pill drops below the clock only when both don't fit (≈ 390px and narrower; they need ≈ 363px). When it wraps it sits **left-aligned at content width** (2026-11-27, the §4.1 contact-pill rule; the old `margin-left:auto` is removed)
- **Motion:** Fade `--dur-overlay`. Links enter over `--dur-overlay` with `--ease-spring`, staggered `--stagger-list`.
- **Focus:** Per §6.
- **On the case shell (2026-11-27):** every case page and the About page have the same overlay, built by `cases/shared/case.js` and styled in `cases/shared/case.css` with v1 tokens (`--z-nav`, `--dur-overlay`, `--ease-spring`, `--on-ink-2/-3`, `--border-on-ink`, `--line-on-ink`), so no page carries its markup. Items are the header's own `.pnav` links (same hrefs, `aria-current`: Work on cases, About on About; activating the current item just closes the menu); the top row logo links home; the bottom-row pill reuses the end block's contact link (`../../#contact`). Behaviour per §6: focus moves to the first link, Tab is trapped, `Esc` and Close return focus to the burger, the rest of the page is `inert` and does not scroll (`html.nav-open`). It closes itself when the viewport reaches 1024. The bottom row adds `env(safe-area-inset-bottom)` to its padding.

### 4.11 Footer
- **Where:** the homepage only. Case pages have no footer; they end with the end block (§4.17).
- **Spec:**
  - `--ink`, sheet corners `--r-card`
  - Tagline and links `--on-ink-2` → `--on-ink` on hover/focus
  - Column `h4` and legal in `--on-ink-2`
  - Dividers `--line-on-ink`
  - **Contact column (2026-11-13):** LinkedIn · Telegram · Email, the same labels, targets and `aria-label`s as the About page contact buttons (§4.18): LinkedIn and Telegram open in a new tab, Email is `mailto:`. The `konovalova.store` link is removed
  - **Bottom row `.legal` (2026-11-27):** one row, "© 2026 Liza Konovalova" left and "Kyiv, Ukraine" right, full width, `justify-content:space-between`, `flex-wrap` with gap `.5rem 1rem`: it wraps only if both can't fit (they fit at 360). No "Demo build" or any demo wording in site chrome (§4.21)
  - **Bottom edge (2026-11-27):** `html{background:var(--ink)}` (the body stays `--background`), so iOS Safari overscroll and the area under the browser toolbar continue the footer's ink instead of showing white. Footer content keeps `padding-bottom:calc(2.5rem + env(safe-area-inset-bottom))`, so the CTA and back-to-top stay tappable above the toolbar
  - **Watermark `KONOVALOVA`** (`.fwm`). Color `rgba(255,255,255,.05)` is decorative and kept (v0); size in rem only (T7). The hero has its own watermark (§4.13)

### 4.12 Loader
- **Spec:**
  - `--ink`, `--z-loader`, sheet corners `--r-card` from 640px. **Mobile (below 640, 2026-11-27): no rounded corners**, and the sheet covers the full screen including the safe areas: `inset:0` + `min-height:100lvh` (the large viewport, so it also fills the area behind iOS toolbars; the page uses `viewport-fit=cover`)
  - Brand gap `.5rem` (T7); the brand is the logo component at `1.875rem`/600/`-.01em` (§2.2); line `.t-body-sm`; counter row `.t-mono`
  - Progress width rem-only (T7)
  - Fill uses `--holo-gradient`
  - Counter `000→100` in `--on-ink-2`, tabular
- **Motion:** Fill 1300ms (cubic in-out), sheet `--dur-reveal`, content `--dur-exit`, all `--ease-spring`.
- **Known issue (D4):** not visible during the 2026-11-03 review. On 2026-11-04 the page was in quirks mode (no doctype), which also blocked Lenis scrolling. After adding the doctype and moving the inline photos (~0.5MB of base64) out of the HTML, the loader shows from `000`. Backlog #27 tracks the remaining checks.

### 4.13 Hero
- **Spec:**
  - `--ink` block (D6), replacing `--hero-to`
  - B/W portrait + LiquidReveal color layer + dark vignette
  - **Photo files:** `prototype/assets/hero-bw-{1280,2337}.webp` (the `<img srcset>`, `sizes="100vw"`) and `hero-color-{1280,2337}.webp` (the LiquidReveal source, 2337 when `innerWidth × dpr > 1280`). WebP q84, aspect 2337×1568, no upscaling. **The B/W file is always derived from the color file** (desaturate + contrast 1.08) so both layers align pixel-for-pixel. Sources live in `prototype/assets/src/` and are git-ignored
  - Text uses the on-ink tokens
- **Watermark `KONOVALOVA` (`.wm`):** restored on 2026-11-04 at the owner's request, reversing the earlier removal. Decorative, `aria-hidden`, `--z-decor`, centred, `bottom:7rem`, 700, line-height 1, `-.03em`, white at opacity `.18` on the dark hero, entrance `.rv` (`--y:20px`, delay 300ms). Size follows the footer watermark: v0 `min(13rem,16vw)`, to become rem-only together with `.fwm` (T7, backlog #11).
- **Removed:** the Toolkit list (it moves to About).
- **`.hcard` carousel:**
  - `--glass-rest` (+ `--blur-card`); pane `--glass-rest`
  - Fully keyboard-operable (T10, §6)
  - Captions `--on-ink-2`
- **Rating stars:** color is an open question ([§7 Q3](#71-open-questions)).

### 4.14 About — Toolkit
- `.toolkit` in About, under the statement `h2`, above "Find me online".
- Items: Research, Design systems, UI design in Figma, AI-assisted design, Prototyping in code, Image & video generation.
- Label `.t-mono` and items `.t-body-sm` in `--text-2`; dot icons in `--text-3` (decorative).
- Grid 2 columns, 3 at ≥640, column-gap `1rem`, row-gap `.75rem`.
- Hover `translateY(-2px)` only if the items become links; otherwise the list is static.
- **About block on mobile (2026-11-27):** below 1024 (where `.about` stacks into one column) the decorative big globe `.globe .big` is hidden and the column gap drops from `3rem` to `1.5rem`; the small inline globe stays next to "Based in Kyiv…" (`.note`). Desktop (≥1024) is unchanged. At 390: the section goes from 1032 to 792px (−240px).

### 4.15 Project card (small) `.pc`
"Other projects" block in `#works`, below the Selected work `.cards`. Smaller sibling of the case card (§4.4). (v1, 2026-11-04)

- **Layout:**
  - Block heading `h3` "Other projects", centred, `.t-h4`, `margin-bottom:2rem`. Block `margin-top:5rem` after `.cards`.
  - Grid `.pcards`: 1 column → 2 (640) → 3 (1024), gap `1.5rem`. Six cards = 3×2 on desktop.
- **Spec:**
  - `<a class="pc" href="…">` (currently `#`), flex column, `min-height:14rem`, `height:100%` so cards in a row match
  - `--ink`, `--r-card-sm`, padding `1.5rem`, ring `0 0 0 1px var(--line-on-ink)`
  - Content, in order: title `h4` `.t-h5` in `--on-ink`; one-sentence description `.t-body-sm` in `--on-ink-2` (`margin-top:.5rem`); exactly one tag (§4.3, `--line-on-ink` border, `--on-ink-2`) pushed to the bottom (`margin-top:auto`, `padding-top:1.25rem`)
  - No wordmark, no holo gradient text, no meta row, no badge (these stay case-card only)
- **States:**

  | State | Behaviour |
  |---|---|
  | Hover / focus | `translateY(-8px) scale(1.012)`, `--dur-surface`, `--ease-hover` (same as §4.4) |
  | Focus ring | `--ring-light`: the ring sits on the light page outside the card |
  | Active | Hover visual |

- **Droplet:** `data-holo="lg"` (radius 72, magnet), same as case cards.
- **Motion:** `.rv` entrance, `--y:24px`, stagger `--stagger-list` (0–400ms).
- **Placeholders:** unknown copy is written as "Description TBD" / "Tag" and marked `<!-- TBD -->` in the markup (Appmatrix, 2026-11-04).
- **Live cards (2026-11-27):** TrashOut is live and first in the grid: `<a class="pc" href="cases/trashout/" data-holo="lg">`, no badge; the other five stay as below, stagger renumbered `0–400ms` in DOM order.
- **Not built yet (2026-11-13, Portfolio 2.0):** the other cards are `<a class="pc" role="link" aria-disabled="true">` with no `href` (not focusable, not a link target) and no `data-holo`. `cursor:default`; the hover/focus/active lift applies only to `.pc:not([aria-disabled])`. The title sits in `.pc-hd` (flex, `space-between`, gap `.75rem`) with a **"Soon" badge** `.pc-soon.t-mono`: the "Design" pill's gradient (same declaration as `.bt.h`, §4.19), `--ink` text (9.46:1 at the gradient's darkest point, 13.15:1 at its lightest), no visible border (a `1px` transparent border with `background-origin:border-box` keeps the v1 size), `--r-pill`, padding `.25rem .75rem` (the §4.17 tag padding). Remove the badge and restore the `href` when a case ships.

### 4.16 Accordion row `.acc` / `.srow`
"What I do best" list. Replaces the link rows of §4.5: each row is a disclosure button. (v1, 2026-11-04)

- **Markup:** `ul.acc > li > h3 > button.srow[aria-expanded][aria-controls]` + `div.sp[role=region][aria-labelledby]`. The button holds the index `.ix`, the title `.st` and the `+` badge `.ar` (`aria-hidden`). Index, title sizes, dividers and hover follow the shared spec in §4.5.
- **Panel content:** two lines of text (`.t-body`, `--text-2`, `max-width:30rem`) and one case link `.cl` ("<Case> case study →", `.t-label`, `--accent`, D1). Exception (2026-11-27): row 04 "Design engineering" links to the site's own source, "This portfolio, built in code →" → `https://github.com/konovalova-liza/portfolio`, `target="_blank" rel="noopener"` plus the visually hidden "(opens in a new tab)"; same `.cl` style and arrow. Indented to the title column: `padding-left:4.25rem` → `5.5rem` (640) = row padding + index width + gap; bottom `2rem`.
- **Behaviour:**
  - Click, `Enter` or `Space` toggles the row (native button)
  - **One open at a time:** opening a row closes the others; activating the open row closes it. All rows start closed
  - A closed panel is `visibility:hidden`, so its link is out of the tab order
- **States:**

  | State | Behaviour |
  |---|---|
  | Hover / focus | Row `--surface` bg + padding shift (`--dur-surface`); `.ar` `scale(1.08)` (`--dur-micro`) |
  | Focus ring | `--ring-light` |
  | Expanded | `+` icon `rotate(45deg)` → ×, `--dur-micro`, `--ease-hover` |
  | Link hover / focus | Arrow `translateX(3px)`, `--dur-micro` |

- **Motion:** The panel opens and closes by `grid-template-rows` `0fr ↔ 1fr`, `--dur-overlay` (400ms), `--ease-spring`; `visibility` flips at the end of the close. Under reduced motion every transition is off (§5.4), so the panel switches instantly.
- **Droplet:** `data-holo="md"` on the button.

### 4.17 Case page
Every case page shares one shell. (v1, 2026-11-05)

- **Structure:** header → dark intro block → case body (`<main>`) → end block. **No footer on case pages** (§4.11 is the homepage only).
- **Files:**
  - `cases/shared/case.css`: the shell (the §2.0 token block, base reset, header, intro, end block). Main tokens only, never `--dg-*` or another case's prefix.
  - `cases/shared/case.js`: the header clock.
  - `shared/type.css`: the type scale (§2.2), the same file the homepage uses.
  - `shared/components.css`: the contact button (`.pill`, §4.1), the same file the homepage uses.
  - `cases/_template/index.html`: the starter page.
- **Rules:**
  - New cases start as a copy of `cases/_template/` at `cases/<slug>/index.html`.
  - The shell is **never restyled per case**. A change to the header, intro or end block is made in `cases/shared/case.css` and applies to every case.
  - A case may have its own visual language **only inside `<main>`**, under its own scope class and token prefix (like `.digest` / `--dg-*`), documented as its own §5.x section (Digest: §5.7; GAAPT: §5.8, whose dark body also sets `body.case-gaapt` so the area behind the sheets' rounded corners matches it). Shared case-body blocks use the `.cb-*` components below; anything else stays in the case's own scope.
  - **No process-meta section.** Case pages have no "How it's built", "Under the hood" or similar section about how the page was made. A case ends with its body, then the end block. (2026-11-05: removed from Digest.)
  - Load order: case stylesheet(s), then `shared/type.css`, then `shared/components.css`, then `case.css`, then the page's own `<style>`.
  - **Case fonts (2026-11-05).** A case body may use its project's own font plus at most one more font proposed in that case's chat: **two own fonts per case at most**. They are used only inside `<main>` under the case scope class (like `.digest`), never in the shell. The case's own sizes go into a short case token scale under its prefix (like `--dg-*`), documented in its §5.x section. **Minimum 12px for any text, 14px for reading text** (paragraphs, list items, answers).
- **Header** (`header.top.ink`, a direct child of `body` just before the `.ink.case-hero` sheet, sticky, §4.7 single on-ink variant; 2026-11-28, it used to sit inside the sheet):
  - Logo → `../../`; `.pnav` Home / Work (`aria-current="page"`) → the site root `../../` (Home, no hash; 2026-11-27) and the anchor `../../#works`, About → `../../about/`, Contact → `../../#contact` (2026-11-13, §4.7 items); `.chip` Kyiv clock (`data-time`, `data-date`, filled by `case.js`). Below 1024 an icon-only burger (§4.7) sits right of the chip in a `.hr` group (`case.js` moves the chip into it) and opens the menu overlay (§4.10).
  - `.shell` row, `justify-content:space-between`, gap `1.5rem`, padding-block `1.25rem` → `1.5rem` (640), `min-height:var(--hdr-h)`. `.pnav` from 1024, `.chip` from 768.
  - Sticky, `--z-header`, `scroll-padding-top:var(--hdr-h)` on `html`: the shell rule in §4.7 "Sticky".
  - States per §4.7: logo `scale(1.04)`; pnav `translateY(-2px)` + `--on-ink`; ring `--ring-ink`.
- **Dark intro block** (`section.shell.intro` in the `.ink.case-hero` sheet, which starts right under the header; sheet corners `0 0 var(--r-card) var(--r-card)`):
  - Padding `2.5rem 0 5rem`, `3rem 0 7rem` at ≥1024.
  - In order: `.back` "← All work" (→ `../../#works`; `.t-label`, `--on-ink-2` → `--on-ink`, hover/focus `translateX(-4px)`, `--dur-micro` `--ease-hover`); `.eyebrow.t-mono` "Case study" (on ink, `margin-top:3rem`); `h1#intro-title` (`tabindex="-1"` so scripts can focus it; `.t-h1`, `max-width:18ch`; **text fill `--holo-gradient`** via `background-clip:text` (2026-11-13, D1 amendment; solid `--on-ink` fallback, `CanvasText` in forced colors, `padding-bottom:.12em; margin-bottom:-.12em` for descenders, `width:fit-content` so the gradient spans the words rather than the 18ch box; set once in `cases/shared/case.css`, so it applies to every page on the shell, the About page included); no ring on programmatic focus, `--ring-ink` on keyboard focus); `.sum` (`.t-body`, `--on-ink-2`, `max-width:40rem`, `margin-top:1.5rem`); `ul.tags` fact chips (`li` = `<b>` label + value: `1px --line-on-ink`, `--r-pill`, `.5rem 1rem`, `.t-body-sm` on the `ul`, `--on-ink-2`; label `<b class="t-mono">` `--on-ink-3`; gap `.5rem`, `margin-top:2rem`); `.ctx` context paragraph (`.t-body`, case text, `--on-ink-2`, `max-width:40rem`, `margin-top:3rem`).
- **End block** (`section.ink.case-end#case-end`, `aria-label="Next"`; the board's "Skip the board" link targets `#case-end`):
  - Full-bleed `--ink` sheet across the whole viewport, top corners `var(--r-card) var(--r-card) 0 0` (mirrors the intro sheet). Content sits in `.shell`, so it uses the standard side gutter (§2.3).
  - **Compact (2026-11-05):** padding-block `2.5rem`, `3rem` at ≥1024 (half the earlier `5rem` / `6rem`). At 1440: 242 → 144px. The bottom padding adds `env(safe-area-inset-bottom)` (2026-11-27), and `case.css` sets `html{background:var(--ink)}` so overscroll below the end block stays ink (same rule as §4.11).
  - **Left: next case.** `a.cend-next` → `../<next-slug>/`: `.k` "Next case →" (`.t-mono`, `--on-ink-2` → `--on-ink`) above `.t` the next case's title, gap `1rem`.
  - `.t` type: `.t-h4` (30px at ≥640, 24px below), `--on-ink`. The arrow icon is `1em`, so it scales with the text.
  - **No next case yet (fallback; Recruiting platform today, the last case after Digest → TrashOut → Recruiting platform, 2026-11-28):** the same link with only `.t` "← All work" → `../../#works`.
  - **Right: contact button.** The shared `.pill.light.arrow` "Start a conversation" with the `↗` badge, the same component, text and size as the homepage footer CTA. It links to `../../#contact`; the homepage opens the contact modal (§4.9) once the loader is done when the URL hash is `#contact`.
  - **Layout:** below 1024 stacked (column, gap `2rem`, `align-items:flex-start`: both items at content width, left-aligned; the contact pill is never full width, §4.1); at ≥1024 one row, `align-items:center`, `justify-content:space-between` (the homepage `.fcta` breakpoint).
  - **States:** `.cend-next` hover/focus-visible: `.k` → `--on-ink`, the arrow nudges `translateX(4px)` (→) or `translateX(-4px)` (←), `--dur-micro` `--ease-hover`. The pill follows §4.1. Focus ring `--ring-ink` (2px, offset 2px) on both. Both are `data-holo="md"`.
  - The end block replaces any per-case "Back to all work" button: the left slot already covers it.
- **Droplet:** the glass droplet (§5.2) is on Digest only for now (`digest.js`, CSS in its page `<style>`). It is added to `cases/_template/` after backlog #25.
- **Case body components (v1, 2026-11-09).** The building blocks of every deep case, inside `<main>` on the light page. Styles: `cases/shared/case.css` (prefix `.cb-`); skeleton: `cases/_template/index.html`. Each block sits in `.shell`. Text uses the §2.2 classes only. They are static: no hover, no scroll or entrance animation yet, so there are no transitions and no motion tokens in use.
  - **New tokens** (`:root` in `case.css`, used only by `.cb-*`):

    | Token | Value | Where / why |
    |---|---|---|
    | `--cb-measure` | `62ch` | Max line length of prose, leads, captions, summary items, feature text: a comfortable reading measure |
    | `--cb-col` | `48rem` | Text column: section head, prose block, inset figure, decision text, outcomes, quote, todo. Wide enough for an inset screenshot, narrower than the 88rem shell |
    | `--cb-sticky-top` | `calc(var(--hdr-h) + 2rem)` | Feature-row text `top` while sticky: below the sticky header (§4.7) plus a `2rem` gap (2026-11-28; was `2rem`). Sections use `scroll-margin-top:2rem`, added to the `html` scroll padding |
    | `--cb-crop` | `16/10` | Window of the crop figure: shows the top of a tall dashboard at the usual screen ratio |
    | `--cb-step-w` | `80%` | Steps item width below 1024: the next item peeks by 20%, which is the overflow hint |
    | `--cb-step-w-lg` | `40%` | Steps item width at ≥1024: about 2.5 items in view, so form screenshots stay readable (~500px wide at 1440) and the next item peeks in as the overflow hint. Replaces the old equal-columns row (2026-11-09) |
    | `.cb-ph--16x10` / `--16x9` / `--4x5` | `aspect-ratio` 16/10, 16/9, 4/5 | Template placeholders only (gray boxes standing for screenshots); real images take their ratio from `width`/`height` |

  - **Shared rules:**
    - Section padding-block `2.5rem` → `3.5rem` (1024), so two sections are `5rem` / `7rem` apart (the `.sec` rhythm, §2.3). The summary opens with `5rem` / `7rem` when it follows the intro directly; after an opening section (e.g. a first wide figure in `.cb-section`) it takes the section padding `2.5rem` / `3.5rem` instead (`.cb-section+.cb-summary`), so the gap above it equals the gap between sections (2026-11-09); the last section closes with `5rem` / `7rem` before the end block. Blocks inside a section are `3rem` apart (`.cb-flow`).
    - Breakpoint for every multi-column layout: **stacks below 1024**, except the rejected alternatives (2 columns from 640).
    - Borders follow T4: decorative `1px solid --line` (summary rules, cards, outcome rows, tags, quote rule); the Todo block is the one dashed exception.
    - Images: `<img>` with a real `alt`, `width` and `height` attributes, and `loading="lazy"` on every image except the first one on the page. Source screenshots are 2880px wide; `width:100%`, `height:auto` scales them.
    - Don'ts (all components): no `--accent`, no holo, no raw colors, no `vw` sizes, no hover effects on non-interactive blocks, no `data-holo`.

  1. **Section** `section.cb-section#<id>` + `.cb-head`.
     - *Purpose:* one numbered chapter of the case; the `id` is the anchor (`#context`, `#problem` …).
     - *Content:* `.eyebrow.t-mono` (§4.2) with the number in `.cb-num` (`--text`) before the label ("01 Context & role"); `h2.t-h2` (`margin-top:1.25rem`); optional lead `p.cb-lead.t-h5` in `--text-2`, `max-width:--cb-measure`, `margin-top:1.5rem`. Head `max-width:--cb-col`, `margin-bottom:3rem`.
     - *Variants:* with or without lead. *States:* static. *Don't:* skip numbers or nest sections.
  2. **Summary** `section.cb-summary` (`aria-label="Summary"`) with a `dl` of three `div`s.
     - *Purpose:* the case in three lines, right after the intro: Problem / What I did / Outcome.
     - *Content:* `dt.t-mono` (`--text-2`), `dd.t-body` one or two lines (`max-width:--cb-measure`, `margin-top:.75rem`); each item has a `1px --line` top rule and `padding-top:1rem`.
     - *Layout:* 1 column, 3 columns at ≥1024 (gap `2rem` → `2.5rem`). *Don't:* more than three items or more than two lines each.
  3. **Prose** `.cb-prose.t-body`.
     - *Purpose:* 1–3 paragraphs of case text. Block `max-width:--cb-col`, each child `max-width:--cb-measure`, paragraphs `1rem` apart.
     - *Variants:* bullet list (`ul`, disc) and numbered list (`ol`, decimal): `padding-left:1.5rem`, items `.5rem` apart, markers `--text-2`.
     - *Don't:* more than three paragraphs in a row; put a figure or cards between them instead.
  4. **Figure** `figure.cb-figure` > `.cb-frame` > (`.cb-tag`?) + `.cb-media` > `img`; `figcaption.t-body-sm`.
     - *Purpose:* a framed screenshot with an optional caption.
     - *Frame:* `--surface`, `--r-card-sm`, padding `.75rem` → `1rem` (1024), flex column gap `.75rem` (tag above the image). `.cb-media`: `--r-ctl`, `overflow:hidden`, `var(--ring-hairline) var(--line)`. Caption `--text-2`, `margin-top:.75rem`, `max-width:--cb-measure`.
     - *Variants:*
       - **wide** (default): container width.
       - **inset** `.cb-figure--inset`: `max-width:--cb-col`, the text column.
       - **pair** `.cb-pair` around two figures: 2-up from 1024, gap `1.5rem`.
       - **stack** `.cb-stack`: vertical group, gap `1.5rem`.
       - **crop** `.cb-figure--crop`: `.cb-media` `aspect-ratio:--cb-crop`, `img` `object-fit:cover; object-position:top`, for tall dashboards.
       - **steps** `.cb-steps` (a focusable `div`, `tabindex="0"`, `role="region"`, `aria-label="<Flow>, N steps"`) around an `ol` of 3–5 small figures, each with `.cb-sn.t-mono` "Step 01". At every width a horizontal scroll strip: items `--cb-step-w` wide below 1024 (gap `1rem`) and `--cb-step-w-lg` at ≥1024 (gap `1.5rem`); the peek of the next item is the overflow hint. `scroll-snap-type:x mandatory`, items snap to start, `overscroll-behavior-x:contain`, `padding-bottom:.75rem` for the scrollbar. Arrow keys scroll it while it has focus.
     - *States:* static; `.cb-steps:focus-visible` gets the §3 ring (`2px --ring-light`, offset `2px`).
     - *Don't:* round the steps strip itself (it clips the first label); put text inside screenshots that the caption should carry.
  5. **Tag** `.cb-tag.t-mono`.
     - *Purpose:* a neutral label on a figure: Before, After, Shipped, Rejected, or any short label (a role, a level).
     - *Spec:* `1px --line` outline, `--r-pill`, `--background` fill, padding `.25rem .75rem`, `--text-2`. Non-interactive (§3).
     - *Don't:* color-code (meaning is in the text), use `--accent`, or make it a link.
  6. **Cards** `ul.cb-cards` > `li.cb-card`.
     - *Purpose:* 2–3 parallel points (findings, principles): `h3.t-h5` + `p.t-body-sm` in `--text-2` (`margin-top:.75rem`).
     - *Spec:* `1px --line`, `--r-card-sm`, padding `1.5rem`, no fill. 1 column; at ≥1024 one row of equal columns (gap `1.5rem`).
     - *Don't:* more than three cards, images in cards, hover lift (they are not links).
  7. **Decision** `article.cb-decision`.
     - *Purpose:* one key design decision with its evidence.
     - *Content, in order (`2rem` apart):* `.cb-dlabel.t-mono` "Decision 01" (`--text-2`) + `h3.t-h3` the decision as a statement; `.cb-dblock` "The problem" (`h4.t-mono` `--text-2` + `p.t-body`); the chosen option as a Figure with the **Shipped** tag; `ul.cb-alts` 1–4 rejected alternatives, each a smaller Figure with the **Rejected** tag and a one-line reason as its caption (1 → 2 columns at 640 → 4 at 1024, gap `1rem`); `.cb-dblock` "Why" + paragraph.
     - *Variant — text only* `ul.cb-alts-text`: no images; each row is the Rejected tag + `b.t-label` name + one-line reason (`t-body-sm`, `--text-2`, own line), rows split by `1px --line`, `max-width:--cb-col`.
     - Two decisions in a row are split by a `1px --line` rule with `5rem` above and below.
     - *Don't:* more than four alternatives; a reason longer than one line; mark the chosen option with color.
  8. **Feature row** `.cb-feature` > `.cb-ftext` + `.cb-fmedia`.
     - *Purpose:* one feature of the final UI: `h3.t-h4` + `p.t-body` (`--text-2`) beside its screenshots.
     - *Layout:* at ≥1024 a 12-column grid (gap `2.5rem`, the hero grid gap): text columns 1–4, media 5–12; `.cb-feature--flip` puts media in 1–8 and text in 9–12. The text is `position:sticky; top:var(--cb-sticky-top)`, so it stays in view while tall media scrolls past. Below 1024: static, one column, text first (DOM order), gap `2rem`. Rows are `5rem` apart.
     - *Don't:* put more than one heading in the text column or make it taller than the viewport (sticky would hide its end).
  9. **Stats** `dl.cb-stats` > `div` > `dt.t-stat` + `dd.t-body-sm`.
     - *Purpose:* 2–4 measured results. Numbers use the §2.2 `stat` style (Geist Mono 600, tabular, 72 / 48px), in `--text`. Label `max-width:18ch`; optional source line `span.cb-src.t-caption` (`--text-2`).
     - *Layout:* 2 columns, 4 at ≥1024 (column gap `2rem`, row gap `3rem`, the `.sg` grid).
     - *Variants:* **qualitative** `ul.cb-outcomes.t-body`: outcome rows split by `1px --line`, padding-block `1rem`, `max-width:--cb-col`. **Note** `p.cb-note.t-caption` (`--text-2`, `margin-top:2rem`) for "Metrics weren't tracked" / "Under NDA".
     - *Don't:* count-up animation (no motion in this step), invented or unsourced numbers, more than four items.
  10. **Quote** `figure.cb-quote` > `blockquote.t-h4` + `figcaption.t-mono`.
      - *Purpose:* one voice from a stakeholder or user. `1px --line` left rule, `padding-left:1.5rem`, `max-width:--cb-col`; attribution `--text-2`, `margin-top:1rem`.
      - *Don't:* names or photos: **attribution by role only** ("Product owner").
  11. **Todo** `aside.cb-todo` (`aria-label="Todo"`), **dev only**.
      - *Purpose:* marks a missing fact while a case is being written: `span.t-mono` "Todo" + `p.t-body-sm` (`--text-2`).
      - *Spec:* `1px dashed --border-ctl` (the one exception to "always solid", T4, so it can't be mistaken for content), `--r-card-sm`, `--surface-soft`, padding `1.5rem`, `max-width:--cb-col`.
      - **A frozen case contains zero Todo blocks.** Check with `grep -c cb-todo cases/<slug>/index.html` before freezing.

### 4.18 About page
`about/index.html` (2026-11-13) is built from the case shell (`cases/_template/`, §4.17) with paths for its folder: header (nav `aria-current` on About), dark intro sheet (eyebrow, title, lead, fact chips, context), light body, end block. The body uses only `.cb-*` components, no case theme: **01 Experience** one Feature row per role (sticky text: company in `.t-body-sm`, role `h3.t-h4`, dates; media column: a Prose bullet list); **02 Skills** `ul.cb-outcomes`, one row per group, label `.t-mono` + value; **03 Education** one Prose line, then the contact links as shared `.pill.light.arrow` buttons (§4.1) in `.ab-links` (page style: `flex-wrap`, gap `.75rem`). End block: left `.cend-next` "Selected work →" to `../#works`, right the standard contact button. Copy: `~/Documents/nxp_screens/about-copy.md`, from the CV. No phone number on the site.

### 4.19 In-progress notice `.wip`
Homepage, `#works`, directly under the "Other projects" heading and above the cards (2026-11-13; v2 same day: moved under the heading, holo gradient, new copy). Tells visitors that the small project cards are being rebuilt as full case studies.

- **Markup:** `aside.wip.rv` (`role="note"`, `aria-label="Portfolio in progress"`) with `span.eyebrow.t-mono` "In progress" (caps via `.t-mono`) and `p.t-body-sm` "These projects are being rebuilt as case studies and will be added very soon c:" (a `&nbsp;` keeps "c:" on the line of "soon").
- **Spec:** full content width (inside `.shell`), `--r-ctl`, padding `1.5rem 1.25rem` (1.5× the v1 height: 45 → 69px at 1440), flex wrap, `align-items:center`, gap `.5rem 1.5rem`, `margin-bottom:1.5rem` (the `.pcards` gap, so the strip reads as the first row of the grid).
- **Background:** the "Design" pill's gradient, the same declaration as `.bt.h` (§4.8): `linear-gradient(135deg, var(--holo-1), var(--holo-2) 55%, var(--holo-3))`. Holo as a background is allowed by D1. Note: the §2.0 token `--holo-gradient` (even stops) is not defined on the homepage yet (backlog #7) and differs from the pill's 55% stop, so the pill's own declaration is reused.
- **Colour on the gradient:** eyebrow, text and dot all `--ink`. `--accent` is not used here: it is 2.65:1 on the gradient's darkest point and fails 3:1 for the dot.

  | On the gradient | Darkest point `#b9a7ff` (lavender stop) | Lightest point `#ffc7a3` (peach end) |
  |---|---|---|
  | `--ink` text / eyebrow / dot | 9.46:1 | 13.15:1 |
  | `--accent` (not used) | 2.65:1 | 3.68:1 |

- **Pulse:** the eyebrow's own dot (§4.2) in `--ink`, animated by `wip-pulse`: opacity `1 → .35 → 1` and scale `1 → .7 → 1`, `--ease-hover`, infinite.

  | New value | Value | Where / why |
  |---|---|---|
  | `--dur-pulse` | `2000ms` | One breath of the in-progress dot: slow enough to read as "alive", not as an alert |
  | `wip-pulse` low point | opacity `.35`, scale `.7` | The dot fades and shrinks without disappearing, so the strip never looks broken |

- **Reduced motion:** static dot (the global reduced-motion rule sets `animation:none`).
- **Don't:** use it as a banner at the top of the page, make it dismissible, or put `--accent` or holo colours on its text (D1).

### 4.20 Back to top `.totop`
Every page: homepage, About, all case pages and the template (2026-11-13). One component: styles in `shared/components.css`, behaviour in `shared/totop.js` (linked with `defer` from each page; the script creates the button, so no page carries its markup).

- **Markup (created by the script):** `button.pill.{dark|light}.totop` with `aria-label="Back to top"` and the sprite's `#i-r` arrow rotated `-90deg`. Reuses `.pill` (§4.1): its `.dark` / `.light` colours and its hover `scale(1.04)`.
- **Size and place:** `2.75rem` square (44px), `--r-pill`, fixed bottom-right at the page side gutter (`1.25rem`, `2rem` from 640), `max()` with `env(safe-area-inset-right/bottom)`. `z-index:--z-header`: above the page, below the menu (`--z-nav`) and the modal (`--z-modal`).
- **Variants** (`<body data-totop="light">` selects light; default dark), chosen by the body background under the button:

  | Page | Body under the button | Variant |
  |---|---|---|
  | Homepage | white `--background` | dark: `--ink` fill, `--on-ink` arrow |
  | About, Romper, Design Digest | white (Digest: the white dotted board) | dark |
  | GAAPT, NXP, TrashOut | `--gp-bg` `#172023` / `--nx-bg` `#000` / `--to-bg` `#000` | light: `--surface` fill, `--foreground` arrow, as the footer CTA pill |

  A `1px` ring in the opposite tone keeps the button ≥ 3:1 where it passes over a section of its own colour: dark has `--border-on-ink` (3.77:1 on `--ink`), light has `--border-ctl`. Fill vs body: `--ink` on white 19.8:1; `--surface` on `#000` 18.44:1, on `#172023` 14.55:1.
- **When it shows:** hidden until `scrollY > 2 × innerHeight`, then fades in (`opacity` over `--dur-micro`, `--ease-hover`). While hidden it is `visibility:hidden`, `aria-hidden="true"` and `tabindex="-1"`: not seen, not focusable, not announced. Also hidden while the menu (`#nav.open`) or the contact modal (`#modal.open`) is open, and when it cannot fit above the stop element.
- **Never over the footer contacts:** the stop element is the homepage `.fcols` (footer columns with the contact links) or the `.case-end` end block. When it scrolls into view, the button is lifted (`--totop-lift`, through the `translate` property) so its bottom stays one gutter above it.
- **Scroll:** one passive `scroll` listener, throttled to one `requestAnimationFrame` per frame, plus a `MutationObserver` on the menu and modal classes.
- **Click:** scroll to the top (smooth; the homepage scrolls through its Lenis instance, exposed as `window.siteLenis`), then focus the page title with `preventScroll:true` (no second jump): `#intro-title` on case pages and About, the hero `h1` on the homepage (given `tabindex="-1"` on first use). Under `prefers-reduced-motion` the jump is instant.
- **Focus ring:** `--ring-light` on the dark variant, `--ring-ink` on the light one, `2px`, offset `2px`.
- **Tokens:** only existing ones. The homepage now also defines the §2.0 tokens `--border-on-ink`, `--ring-ink` and `--z-header` (same values as `cases/shared/case.css`), which the shared button needs.
- **Don't:** add it per page, show it over the footer contacts or the end block, or keep it focusable while hidden.

### 4.21 Site-wide chrome rules (2026-11-27)
- **Clean URLs.** No internal link, canonical, `og:url`, redirect target or JS-built link contains `index.html`. Use directory URLs, relative so `localhost` keeps working: home = the site root (`./`, `../`, `../../`), `about/`, `cases/<slug>/`, anchors as `../#works`, `../../#contact`. The redirect stubs (`resume.html`, `cases/*.html`, `prototype/index.html`) target directory URLs too. Comments may still name the file `index.html`. Check: `git grep -n 'index\.html' -- '*.html' '*.js'` returns only comments.
- **Burger breakpoint.** Every page (homepage, cases, About) shows the icon-only burger exactly where the inline nav is hidden (below 1024) and never both (§4.7, §4.10).
- **Arrow badges:** every round badge uses ↗ only and rotates with the case-card motion (none under reduced motion); text-link arrows keep →/← and never rotate (§4.1).
- **Favicon:** a root `favicon.ico` (16/32/48, rendered from the inline SVG star in `--ink`) answers `/favicon.ico`, and every page, the redirect stubs included, carries the inline SVG `<link rel="icon">`.
- **Contact pill** is never full width; it wraps below, left-aligned, at content width (§4.1).
- **Footer bottom row** is one `space-between` row, © left, city right (§4.11).
- **No demo wording in site chrome** (footer, header, menu, end blocks): no "Demo build", "demo", "preview". Case content (live demos inside cases) is exempt. The contact modal has no demo wording either since it sends for real (2026-11-27, §4.9).
- **Bottom edge is ink** on every page: `html` carries `--ink`, the page body `--background` (§4.11, §4.17).
- **No new tokens.** These rules reuse existing values: `2.75rem` (the `.totop` size), `1.5rem` (spacing scale), `--dur-micro`, `--ease-hover`; `100lvh` is a unit already used by the hero grid.

### 4.22 Content and voice
- **No trailing period (Liza, 2026-11-27):** a period stays only between sentences; every text block (heading, eyebrow, paragraph, list item, card text, caption, label, button, table cell, chip, form message, demo copy, template placeholder) ends without one. Exceptions: `...`, decimals, abbreviations (e.g., etc.), URLs, e-mails, code, alt text, meta/OG descriptions and text inside images.

---

## 5. Effects rules

### 5.1 LiquidReveal (hero brush)
- **Where:** The hero only. It reveals a color image over the B/W portrait (D3).
- **Parameters:** `FX.brush` ([§5.3](#53-effect-config-object)). Radius `143`.
- **Disabled when:** `(pointer: coarse)`, `pointerType==='touch'` or `prefers-reduced-motion`. The hero then shows the **static B/W photo** (D3).

### 5.2 Glass holo droplet cursor
- **Where:** **Every page**, including the hero and case pages (D3). Hidden (radius 0) over the loader, menu and modal.
- **Radii** (`FX.drop.radius`):

  | Zone | Radius |
  |---|---|
  | `default` | 16 |
  | `md` (`[data-holo]`) | 30 |
  | `lg` (`[data-holo="lg"]`, magnet `.18`) | 72 |
  | `read` (`[data-read]`) | 5 |
  | `hero` | 16 |
  | `heroHolo` | 30 |
  | `off` | 0 |

- **In the hero (D3):**
  - The droplet renders **above** the brush canvas (`--z-cursor` > `--z-bg`)
  - Diameter must be **< 143px**, so the hero radius is ≤ 71. With 16/30 the diameters are 32/60
  - The droplet's low centre alpha (`.06`) lets the color revealed by the brush show through. The `#lens` backdrop blur is **not** shown over the hero, because it would re-blur the live brush canvas every frame (§5.6). The shader rim carries the glass look there
  - The brush keeps painting under the droplet
- **Disabled when:** `(pointer: coarse)`, `pointerType==='touch'` or `prefers-reduced-motion`. No droplet or lens is rendered (D3).
- **Position:** The droplet centre equals the pointer, except for the `follow` smoothing and the `lg` magnet. Measured offset ≤ 1.3px at 1440 and 745 widths (2026-11-04). The canvas is `FX.drop.box` CSS px square and follows the droplet via `transform`; the shader's `uDpr` is the exact backing/CSS ratio.

### 5.3 Effect config object
All effect constants live in one JS object (T5), `FX` in `prototype/index.html`. The values are v0 except `drop.radius.hero` and `heroHolo` (v1, D3) and the performance fields `dprMax`, `drop.box`, `drop.settleMs` and `countUp` (2026-11-04).

```js
const FX = {
  dprMax: 1.5,                                   // both canvases (§5.6)
  brush: { radius: 143, decay: .016, idleDecayStep: .004, idleDecayMax: .5,
           idleClearFrames: 120, stepRatio: .3, maxStamps: 60 },
  drop:  { radius: { off: 0, read: 5, default: 16, md: 30, lg: 72, hero: 16, heroHolo: 30 },
           follow: .2, grow: .12, magnet: .18, drawMin: .4, lensMin: 2,
           settleMs: 1200,                       // wobble keeps animating this long after the last pointer move
           box: 192 },                           // droplet canvas size, CSS px (≥ 2 × 72 × 1.2 + AA)
  countUp: { duration: 1200, stagger: 80, threshold: .35 }
};
// invariant (D3): 2 * max(FX.drop.radius.hero, FX.drop.radius.heroHolo) < FX.brush.radius
```

### 5.4 Reduced motion
- CSS kills animations and transitions, and forces reveals visible.
- Lenis is off.
- The loader still renders `000→100` but completes instantly (open: see backlog #27).
- No LiquidReveal and no droplet (D3).
- **Stats show final values immediately (T11).** Otherwise the count-up starts once, when `.stats` is 35% in view (IntersectionObserver, which also works with Lenis because Lenis drives native scroll), over 1200ms with an 80ms stagger.
- The carousel swaps instantly.

### 5.5 Touch / coarse pointer
- No droplet, no lens, no brush (D3).
- Every hover rule is inside `@media (hover:hover)`, so no hover state sticks on touch (T9).


### 5.6 Performance
Target: 60 fps while scrolling and moving the pointer, and an idle page when nothing moves. Measured on 2026-11-04 (Chrome, 1440×900, DPR 2, 10s scripted wheel + pointer trace): 53 → 60 fps, frames dropped at 60Hz 70 → 1–4, 0 main-thread frames > 16ms; rAF callbacks while idle 441–540 / 3s → 0.

- **One rAF loop.** Every per-frame effect (Lenis, brush, droplet, count-up) is a task in one shared `requestAnimationFrame` loop. A task returns `true` while it still has work; the loop stops when none does and restarts on input (`wake()`). No effect may start its own perpetual rAF.
- **Handlers only record.** `pointermove`, `scroll`, `wheel` and `keydown` handlers store coordinates or flags and call `wake()`. All reading and drawing happens inside the loop.
- **No layout reads per frame.** Rects (`#home`, every `[data-holo]` and `[data-read]`) are cached in document coordinates by `measure()` on resize, body resize, image load and `transitionend`. Zones are hit-tested against that cache, not `elementFromPoint`. The scroll offset is read once per frame (`lenis.animatedScroll`, else `scrollY`) before any style writes.
- **Pause when idle or hidden.**
  - The brush stops when its trail has fully faded and the pointer is still, and does not render while the hero is off-screen (IntersectionObserver; the trail is cleared on exit).
  - The droplet stops `settleMs` after the last pointer move, once position and radius have converged, keeping its last frame.
  - The loop does not run while `document.hidden`.
- **Canvas density.** `devicePixelRatio` is capped at `FX.dprMax` (1.5) for both canvases.
- **Small droplet canvas.** `#drop` is a `FX.drop.box` square that follows the droplet with `transform`, not a full-viewport WebGL canvas.
- **Brush fade on the dirty rect only.** `destination-out` fades only the bounding box of stamps since the trail was last empty. Outside it the canvas is already transparent, so the result is identical.
- **Compositor-only writes.** Moving or resizing the droplet and lens changes only `transform` and `opacity` (the lens is a fixed 160px box scaled by `transform`), and only when the value changed.
- **No live `backdrop-filter` over animated content.** A backdrop blur above a canvas that changes every frame is re-rendered every frame.
  - `.hcard` uses a **pre-blurred glass**: a static `filter:blur(12px)` copy of the hero photo with the same cover math, vignette and `.12` white tint, positioned by `measure()`. Measured difference against the live blur: mean 0.4/255 at 1440, 8/255 at 745.
  - `.chip` and `.menu-btn` have no blur. It was invisible over the dark backdrop: mean difference ≤ 0.5/255.
  - The lens is hidden over the hero (§5.2).
  - `backdrop-filter` stays only on static overlays (modal scrim) and on the lens outside the hero.

### 5.7 Digest scope
Values introduced by the Design Digest case page (`cases/design-digest/`, added 2026-11-04). They are custom properties on `.digest` and are used **only** inside it (`digest.css`, read by `digest.js`). Board geometry is in Figma px (1:1 with `board.json`), so these values are px, not rem.

| Token | Value | Where / why |
|---|---|---|
| `--dg-dot` | `rgba(17,17,17,.18)` | Grid dot color on the world (`--background`). Decorative, not text or a UI border, so T1/T4 don't apply |
| `--dg-dot-r` | `1px` | Grid dot radius (2px dots) |
| `--dg-grid` | `24px` | Grid spacing (`background-size`) |
| `--dur-camera` | `600ms` | `camera.goTo()` move, eased with `--ease-spring`. Instant under reduced motion |
| `--dg-cam-pad` | `48px` | Inset the camera keeps when a section is larger than the viewport |
| `--dg-cam-pad-top` | `88px` | Top inset of the camera: room for the floating tab bar. Sections centre in the space below it |
| `--dg-bar-bg` | `#2c2c2c` | Digest tab bar (Figma-style floating toolbar), `--dg-bar-r` `12px`, `--dg-bar-shadow` `0 4px 16px rgba(0,0,0,.16), 0 1px 3px rgba(0,0,0,.12)`, `--dg-bar-top` `16px` from the board top |
| `--dg-bar-active` | `#0d99ff` | Active tab pill (Figma blue), white text. **Deliberate exception:** white on `#0d99ff` is 2.99:1, below AA for 14px text. Liza's decision on 2026-11-05: it stays as is to match Figma. Do not "fix" it |
| `--dg-bar-text` | `rgba(255,255,255,.7)` | Inactive tabs (`#ffffffb3`), 7.7:1 on the bar; `aria-disabled`, no hover |
| `--dg-bar-gap` | `32px` | Bar → close ✕ |
| `--dg-wwd-scale` / `--dg-wwd-lift` / `--dg-wwd-delay` | `.62` / `168px` / `60ms` | What We Do hover: image scale (origin top centre), title rise, description delay |
| `--dg-lost-min` | `.12` | Share of the board viewport covered by content (pictures, text, controls) below which `.dg-reset` turns dark (`.is-lost`), so a visitor who drifted into empty canvas sees the way back. Added 2026-12-17 after portfolio feedback |
| `--dg-tab-off` | `.45` | Opacity of the other digest tabs (`aria-disabled`, `cursor:not-allowed`, title and sr text "made by teammates, not part of this rebuild"). They looked clickable and read as broken navigation. Each `.dg-tab` is `position:relative` so its absolutely positioned `.sr` text stays inside the scrolling `.dg-tabs`; without it the hidden text escaped the scroller and widened the page to 684px at 390 (fixed 2026-12-17) |
| `--dg-key-step` | `120px` | Arrow-key pan step while the board has focus |
| `--dg-ref-opacity` | `.3` | Dev-only overlay of `assets/ref/board.png` (git-ignored), toggled with `G` on localhost / `file:` / `?dev` |
| `--dg-font` | `"Shantell Sans", var(--font)` | Handwritten Digest text (quiz, hero title and subtitle; labels later). Never used in the portfolio shell |
| `--dg-quiz-correct` | `#2b8a3e` | Quiz check mark. 4.37:1 on `--background` (graphic, ≥3:1) |
| `--dg-quiz-wrong` | `#d6332a` | Quiz sad face. 4.81:1 on `--background` |
| `--dg-quiz-box` | `32px` | Sketchy checkbox size (board box 30 × 33) |
| `--dg-intro-in` | `var(--dur-micro)` (300ms) | Each hero intro step: title, subtitle, every sticker |
| `--dg-intro-gap` | `150ms` | Subtitle start after the title start |
| `--dg-intro-stagger` | `var(--stagger-line)` (120ms) | Between stickers |
| `--dg-intro-draw` | `1200ms` | Loop line draw |
| `--dg-intro-y` | `14px` | Title/subtitle rise (smallest v0 reveal offset) |
| `--dg-intro-scale` | `.92` | Sticker start scale |
| `--dg-ease-draw` | `cubic-bezier(.65,0,.35,1)` | Ease-in-out, **only** the loop draw and the cat's tail wag. The one Digest exception to "every transition names one of the four §2.5 easings" |
| `--dg-paw-green` / `-yellow` / `-pink` / `-purple` / `-blue` | `#cfe891` / `#fcdf7f` / `#fec2ba` / `#deb2ff` / `#d5d9fa` | Paw button hover square and heading highlights, sampled from `board.png`. Blue is also the playlist card. Decorative fills, never text |
| `--dg-paw-size` | `52px` | Paw button hit area (44px sketchy square inside) |
| `--dg-paw-shift` / `--dg-paw-tilt` | `6px` / `-6deg` | Colored square offset and rotation on hover/focus |
| `--dg-print` | `18px` | Paw print in the trail |
| `--dg-trail-in` | `600ms` | Trail fade-in once on load (`--ease-spring`); none under reduced motion |
| `--dg-band-ai` / `--dg-band-brand` | `#eaeaf3` / `#cdcfdc` | What We Do label band behind the AI and Branding cards (the image's own bottom color) |
| `--dg-wag` / `--dg-wag-angle` | `1.6s` / `10deg` | Cat tail: one left-right loop, `--dg-ease-draw`, infinite |
| `--dg-cat-peek` | `64px` | How far the cat sits below the card edge at rest; ears, eyes and nose stay visible |
| `--dg-fs-h` / `--dg-fs-xl` / `--dg-fs-lg` / `--dg-fs-md` | `40` / `64` / `22` / `18px` | Board text: section headings / "That's all, folks" / card labels, group headings, recipe list / roles, notes, pill. Mobile: headings 28px, folks 40px |

**Board navigation (2026-12-17, portfolio feedback).** The board must never trap the visitor. (1) Wheel: once the camera reaches the board edge in the wheel's direction, the event is not prevented, so the page scrolls on and the board deactivates. (2) Touch on tablets (≥768, `touch-action:none`): the part of a vertical drag the camera cannot take is passed to `scrollBy`, so a swipe at the top or bottom edge moves the page. (3) `Reset view` button, bottom right of the board, always visible on the desktop board, glides to Start. (4) `history.scrollRestoration='manual'`: a reload starts at the top of the page with the camera at Start

**Font.** Shantell Sans (SIL OFL 1.1), self-hosted at `assets/fonts/shantell-sans-latin-wght.woff2` with `OFL.txt` beside it. One variable file, `wght 400–600`, latin subset, `font-display:swap`. Weights used: 400 (options, hero subtitle), 600 (quiz title, questions, score, hero title). Figma Hand, used in the Figma file, is free only inside Figma products and **not** licensed for web. Text inside the board uses **board px** fitted to `board.png`, not the §2.2 rem scale (rem grows with the viewport, the board doesn't): quiz title `24px`, questions and options `18px` (line `24px`); hero title `60px`, subtitle `30px`, both scaled with the section via `cqw` so the mobile stack keeps the layout. Score and "Try again" stay `.875rem`.

**Type follow-up (2026-11-05).** The board renders 17 text styles. A follow-up reduces them to 7 Digest tokens: `dg-xl` (64 / 40px), `dg-hero`, `dg-h` (40 / 28px), `dg-lg` (22px, 30px line), `dg-md` (18px, 24px line), `dg-sm` (16px, 24px line) and a Shantell `label` (`.875rem`). It also fixes the mobile hero, where the `cqw` sizes fall to 14px (title) and 7px (subtitle, "Follow the paws") at 375. Until then the board keeps its own sizes, outside §2.2.

**Colors.** The D1/D7 rule that reserves `--accent` and `--error` applies to the **portfolio shell only**. Inside `.digest` the canvas keeps its own palette, so the quiz uses Digest-scope `--dg-quiz-correct` (green check) and `--dg-quiz-wrong` (red sad face). They never leave `.digest`.

**Quiz states** (`.dg-quiz`, one `fieldset` + `legend` radio group per question):

| State | Visual | Behaviour |
|---|---|---|
| Idle | Hand-drawn box `assets/quiz/checkbox.svg#cb-empty`, `--dg-quiz-box`, `2px --text` stroke, round caps. The real radio sits transparent on top of it | Arrow keys move focus only; Space or a click answers |
| Hover (`hover:hover`, unlocked) | Box fill `--surface-2` (`--dg-cb-fill`, inherited into the symbol) | — |
| Focus-visible | `2px --ring-light` ring, offset `2px` (§3), on the radio over the box | — |
| Chosen | — (shown by the Revealed marks) | The first pick locks the question |
| Revealed | Right option → `#cb-check` (`--dg-quiz-correct`); a wrong pick → `#cb-sad` (`--dg-quiz-wrong`); other options stay empty, unpicked wrong text in `--text-2` | Hidden text "(correct answer)" / "(your answer)" for screen readers; result in the form's `aria-live` region; score "N of 3 right" once all three are answered |
| Locked | `cursor:default`, no hover | Clicks and Space are ignored until "Try again" |
| Try again | `.dg-reset`: `1px --border-ctl`, `--r-pill`, `.5rem 1rem`, hover/focus `--surface-2` + `scale(1.04)`, active `scale(.98)` | Appears after the first answer; clears every question and focuses Q1 |

**Quiz frame.** `board.json` quiz = `x 2733, y 146, 572 × 835`: the ink bounding box in `board.png` at 1:1 (no visible inset, so frame = content). On desktop the fieldsets sit at the measured rows (`top` 69 / 342 / 637px, options every 55px); score and "Try again" sit bottom-right in the empty corner, the paw button just below the frame. The mobile stack keeps normal flow.

**Hero stickers.** Each sticker is a `<button>` with `aria-label` = its bubble text ("Design with purpose", "Dig into challenges", "Jam as a team", "Guide the vision"). Default and hover frames are stacked; the hover frame is offset by `--hx/--hy/--hw` so both squares line up.

| Trigger | Result | Timing |
|---|---|---|
| Hover (`hover:hover`), keyboard `:focus-visible` | Crossfade default → hover frame (opacity) | `--dur-micro` 300ms, `--ease-hover` (the ease-out token) |
| Touch tap | Toggles the hover frame (`.is-on`); a tap anywhere else resets | Same |
| Before the intro ends | No swap: every hover/focus/tap rule is gated on `[data-intro="done"]` | — |

**Hero intro** (plays once, the first time the hero is ≥35% in view; camera returns don't replay it). Entrances use `--ease-spring`.

| Step | Start | Duration | Motion |
|---|---|---|---|
| Title | 0ms | 300ms | opacity 0→1, `translateY(14px)`→0 |
| Subtitle | 150ms | 300ms | same |
| Design / Dig / Jam / Guide | 450 / 570 / 690 / 810ms | 300ms each | opacity 0→1, `scale(.92)`→1 |
| Loop line | 1110ms | 1200ms, `--dg-ease-draw` | `stroke-dashoffset` 1→0 (`pathLength="1"`, one subpath) |
| Hovers on | 2310ms | — | `data-intro="done"` |

Reduced motion: `data-intro="done"` at once, so the final state shows instantly and hovers work straight away.

**Asset rule.** Traced illustrations (auto-traced SVGs, MBs of path data) → **WebP 2x** at the board display size, quality ~85, transparent background, cropped to content. Line art (paws, loop line, icons, simple doodles) → **SVG**, optimized. Sources stay in `assets/ref/src/` (git-ignored). Hero stickers: `assets/hero/sticker-{design,dig,jam,guide}-{default,hover}@2x.webp`, placed in hero px (`--sx/--sy/--sw`) measured from `board.png`. Loop line: `assets/hero/loop.svg#loop`, one hand-traced path (2px, round caps), drawn under the stickers. Guide's frames have the dragon's neck baked in outside the square, so a CSS `mask-image` hides everything right of the square (and, on the hover frame, below the bubble) and `loop.svg` draws the neck instead. Quiz checkbox: `assets/quiz/checkbox.svg` (`#cb-empty`, `#cb-check`, `#cb-sad`). Hero weight: 8 WebP 198.1 KB (defaults 77.2 + hovers 120.9) + loop 3.0 KB = **≈201 KB**.

**Static images: crop from `board.png`; export from Figma only if a crop looks bad.** Crops are 1:1 board px, WebP q .85, in `assets/static/`. Line-art props get a transparent background by flood-filling the canvas gray and grid dots (neutral, luminance ≥ 175) from the crop edges; enclosed light pixels are painted white. Photo-like card images are plain rectangle crops. Headings, lists and labels are never baked in: they are live HTML in Shantell Sans. Team doodles: the root SVGs (300–620 KB each, with a photo and a name beside the doodle) → only the doodle frame, WebP 2x at card size (150 × 173 → 300 × 346) in `assets/team/`, named by group and position (`mgmt-1`, `lead-1`, `designer-1`), never by person. The root SVGs stay uncommitted.

**Sections.** Every section in `board.json` is `"done": true`: no placeholder chrome. Content sits at section px from `board.png` via `.dg-at` (`--l/--t/--wd/--ht`) on desktop and flows in DOM order in the mobile stack. A visible `h3` in a template names its section; otherwise a visually hidden one with the `board.json` label does.

**Paw navigation.** One paw button per section (`board.json` `paw`: local x/y, color), `aria-label` "Go to <next label>", `click` → `camera.goTo(next)`. The arrow points at the next paw. Hover/focus-visible: the colored square fades in behind with `translate(--dg-paw-shift) rotate(--dg-paw-tilt)`, `--dur-micro` `--ease-hover`. The trail is one `#i-print` symbol repeated every ~44px on a gentle curve between consecutive paws (static, aria-hidden, desktop only). "Follow the paws… secrets below" sits under the hero with one hand-drawn underline path.

**Tab bar + close.** The Digest nav floats over the board (`position:absolute`, centred, `--z-raised`) like a Figma toolbar: `--dg-bar-bg` bar, one `--dg-bar-active` pill (DX: Enterprise), the other tabs plain `--dg-bar-text`. The close is a bold hand-drawn ✕ (one 4.5px stroke path in a 28px SVG, 44px hit area, `--background` patch so it never reads as a quiz mark) to the right of the bar on the canvas; `aria-label` "Close Design Digest", click/Enter → scroll to the case intro and focus its title. Hover: `rotate(-8deg) scale(1.06)`. Mobile: the bar and ✕ sit in flow above the stack; the tabs scroll inside the bar.

**What We Do cards.** Each card is `tabindex=0`, `role=group`, `aria-label` = title; the description is always in the DOM. Hover / focus-visible / tap (`.is-on`, a tap elsewhere resets): image `scale(--dg-wwd-scale)` from the top centre, title `translateY(-(--dg-wwd-lift))`, description fades in and rises `8px → 0`, all `--dur-micro` `--ease-hover`, description `+--dg-wwd-delay`. Enterprise design is `blur(3px)` at rest and sharp when open. Reduced motion: nothing moves; the description appears at once over the lower card on the card's band color. Mobile stack: description always shown under the title, no blur.

**Camera framing.** A section may set `"camera": {y, h}` in `board.json` to narrow what `goTo()` frames. Playlist uses `y 100, h 595` (heading to card bottom; was `h 600` before the world trim), so the cat is on screen down to 720px-tall viewports.

**Board height and click to activate (2026-11-28).** At ≥768 `.digest` is `calc(100dvh - 2 * var(--hdr-h))` (fallback `calc(100vh - 2 * var(--hdr-h))`): scrolled to the bottom, one screen shows exactly the sticky header (§4.7), the whole board (tab bar at the top, hint at the bottom) and the compact end block. That is the board's default view. The camera measures the board itself (`clientWidth/Height`), so `targetFor()` and clamping follow the new height (at 1512 × 795 the board is 627px, at 1232 × 690 522px; every section still lands 24px below the tab bar). Input rules (camera mode only; the mobile stack keeps normal page scroll):
- **Inactive (default).** The wheel over the board is not touched: the page scrolls normally, from the intro through the board to the end block and back. Drag pans the camera; paws, tabs and ✕ work; arrow keys pan by `--dg-key-step` while focus is in the board.
- **Activation.** A primary-button press on the board (a click or the start of a drag, `pointerdown`) adds `.dg-board.is-active`. While active, the wheel pans the camera on both axes (`preventDefault`).
- **Deactivation.** `pointerleave` from the board (after a drag, when the pointer is released outside), `Esc`, focus leaving the board (`focusout` to an element outside it), and switching to the mobile stack. `ctrl`/`⌘` + wheel (zoom) is always left to the browser.
- **Hint** `.dg-hint` (`aria-hidden`; keyboard users have the skip link, tabs and arrow keys): "Click to explore · drag to move", bottom centre of the board at `--dg-bar-top`, the `.dg-pill` look (`1px --line`, `--r-ctl`, `--surface`, `--dg-font`, `--dg-fs-md`), `pointer-events:none`. Always visible, also while the board is active (no fade). Hidden in the mobile stack.
- **Keyboard.** Page Down / Page Up / Home / End always scroll the page (the board never handles them). Arrow keys pan only while focus is in the board.
- **Focus.** Tab into or inside the world moves the camera to the section *and* keeps the focused control fully in view (`goTo(id,{keep})`, inside `--dg-cam-pad` / `--dg-cam-pad-top`), so keyboard focus is never off-screen in sections larger than the board.
- Replaced (2026-11-28): the wheel dock → pan → hand-off rule from `67bb09c` (fragile with trackpad inertia and window heights: two flicks scrolled the page past the board).
- The droplet (`#drop`, `#lens`) stays deferred (backlog #25, `display:none`); `digest.js` skips WebGL entirely while the canvas is hidden. Its z-index (99/100) is above the header by design (the cursor).
- Touch drag on the board at ≥768 (tablets) pans the camera only (`touch-action:none`); the page scrolls from the header, the tab bar and outside the board. Open.
- Playlist framing (`camera` `h 600`) is taller than the board on windows under ~720px high (board 522px at 690): the camera aligns its heading under the tab bar and the cat sits below the view until you pan. Open.

**World bounds (2026-11-28).** The world (`board.json` `board`) is **3430 × 3518** px, trimmed from 3430 × 3555: its bottom edge is the playlist card's bottom edge, so at the camera's bottom edge the card sits flush with the board's bottom (the hint may overlap it). To fit: playlist frame `h` 731 → 695 and camera `h` 600 → 595; its ↖ paw local `y` 647 → 638 (button and 2px focus ring stay inside); the litter-box prop and its caption 45px up (`y` 3412 → 3367, caption 3330 → 3285) so they are not cut; paw prints below the edge are clipped by the trail's viewBox. Top: no shift needed: at the camera's top edge the hero title clears the tab bar by 72px at 1512 × 795 and 1232 × 690 (≥48px). `board.json` is fetched with `digest.js`'s own `?v=`, so a release bump refreshes the board data too.

**Compact end block (2026-11-28, Digest-only exception to the case shell §4.17).** Why: the board is an app-like canvas; header + board + end block fill one screen, so the end block is a thin bar like the header instead of the shell's tall block. How: the page's `section.case-end` gets `.dg-end`, styled in `digest.css` only (`cases/shared/` unchanged): `.shell` is one row, `align-items:center`, `justify-content:space-between`, gap `1rem`, height exactly `--hdr-h` at every width (84px below 640 and from 1024, 92px at 640–1023; plus `env(safe-area-inset-bottom)` as bottom padding where a device has one). Left: the same `a.cend-next` as one inline link, "Next case →" (`.k`, mono) and "TrashOut" (`.t`) on one baseline, the title at the `h5` size (24px) instead of `h4`. Right: the contact pill; below 640 it is icon-only (`font-size:0` on the label, `.375rem` padding: the 48px round `.bd`), with `aria-label="Start a conversation"` so the name is unchanged. Background `--ink`, top corners `--r-card`, hover and focus rings come from the shell unchanged.

**Cat (playlist card).** Inline SVG peeking from the card bottom (`translateY(--dg-cat-peek)`). The card is `300px` tall (not to the board edge): the old card ran to the frame's bottom, where the camera can't scroll, so the cat sat below the visible area. Tail: `rotate(±--dg-wag-angle)`, `--dg-wag` loop. Hover, focus-visible or tap (`.is-up`, a tap elsewhere resets) → `translateY(0)` in `--dur-micro` `--ease-hover`, showing head and paws. Reduced motion: no wag, no rise. CSS transforms only.

Layout-only values in the mobile stack (<768px): world gap `3rem`, team cards two per row, What We Do cards one column (max 299px), burger 60% wide, playlist card `20rem`, Digest nav in flow. Disabled Digest tabs use the §3 disabled rule (`opacity:.4`).

### 5.8 GAAPT case theme
The GAAPT case (`cases/gaapt/`, added 2026-11-12) has a dark body to match the product. Scope: `body.case-gaapt` and `main.gaapt`, styles in `cases/gaapt/gaapt.css`, linked only from `cases/gaapt/index.html` after `../shared/case.css`. The shell (`cases/shared/`) and the template are unchanged; header, intro and end block are the usual `.ink` sheets.

**Layering** (top to bottom). The body has to stay visibly apart from both the black sheets and the near-black screenshots:
1. Header + intro: the unchanged `.ink` sheet (`--ink` `#0a0a0a`) with rounded bottom corners.
2. Case body: teal-graphite `--gp-bg`, lighter and cooler than the ink, so the intro's rounded corners still read. `body.case-gaapt` takes this colour too, so the area behind the corners is not white.
3. Screenshots: near-black (`#07090A`, the product's own background) on a framed mat, so each image reads as a screen placed on the page, not a hole in it.
4. End block: the unchanged `.ink` sheet.

**Tokens** (on `.case-gaapt`, used only on this page). Contrast ratios are on `--gp-bg`.

| Token | Value | Where / why |
|---|---|---|
| `--gp-bg` | `#172023` | Body background |
| `--gp-glow` | `radial-gradient(1200px 520px at 72% 0, rgba(93,181,173,.08), transparent 70%)` | One soft teal glow at the top of `main`, over `--gp-bg` |
| `--gp-surface` | `#1F292C` | Panels: summary items, cards, decisions, stats, outcomes, todo boxes |
| `--gp-surface-2` | `#263235` | Hover / nested surface (placeholder boxes) |
| `--gp-text` | `#E8EEEF` | Primary text, 14.1:1 |
| `--gp-text-2` | `#AEB9BB` | Secondary text, 8.3:1 |
| `--gp-text-3` | `#93A0A2` | Captions, labels, 6.2:1. The minimum for any text on this page |
| `--gp-line` | `rgba(255,255,255,.09)` | Dividers, card and panel borders |
| `--gp-accent` | `#5DB5AD` | Links and active states inside the case, 6.9:1 |
| `--gp-accent-2` | `#9AD3CD` | Focus ring (inside `main` and on the skip link), link hover, 9.9:1 |
| `--gp-mat` | `#07090A` | Figure frame background behind every image |
| `--gp-mat-border` | `rgba(255,255,255,.10)` | 1px figure frame border |
| `--gp-mat-shadow` | `0 24px 60px rgba(0,0,0,.35)` | Figure depth |

**Mapping** inside `main.gaapt`: the shell variables the `.cb-*` components already use are remapped, so no component CSS is rewritten. `--background` → `--gp-bg`; `--surface` → `--gp-surface`; `--surface-2` → `--gp-surface-2`; `--surface-soft` → `rgba(31,41,44,.6)`; `--foreground` / `--text` → `--gp-text`; `--text-2` → `--gp-text-2`; `--text-3` → `--gp-text-3`; `--line` → `--gp-line`; `--border-ctl` → `rgba(255,255,255,.3)`; `--accent` → `--gp-accent`; `--ring-light` → `--gp-accent-2`. `main.gaapt` also sets `color:var(--text)` (body takes its colour from the light `:root`), `color-scheme:dark` and the glow.

**Selectors overridden beyond variables** (the light look there isn't a variable, the theme adds a panel, or an element sits on the dark body outside `main`):
- `.cb-frame`: `--gp-mat` background, `1px --gp-mat-border`, `--gp-mat-shadow` (radius stays `--r-card-sm`).
- `.cb-figure figcaption`: `--gp-text-3`.
- `body.case-gaapt .skip:focus-visible`: ring colour `--gp-accent-2`. The skip link sits outside `main`, so the remapped `--ring-light` doesn't reach it, and the global `--accent` ring is ~3:1 on `--gp-bg`. This page only; the shell keeps its ring.
- Panels (`--gp-surface`, `1px --gp-line`, `--r-card-sm`): `.cb-summary dl>div` and `.cb-stats>div` (padding `1.5rem`), `.cb-card`, `.cb-outcomes` (padding-inline `1.5rem`, first row without its top rule), `.cb-decision` (padding `1.5rem` → `2.5rem` at 1024). Two decisions in a row are `3rem` apart (the `.cb-flow` gap) instead of the `5rem` + rule + `5rem` split, because the panels already separate them.

**Scoped exception** (this page only):
- **Accent.** The global `--accent` `#4f5bd5` is about 3:1 on `--gp-bg` and fails for links, so inside this case it is replaced by `--gp-accent` (6.9:1), with `--gp-accent-2` for the focus ring. D1/D7 still hold for the portfolio shell.

**Tags.** Before and After use the same neutral §4.17 Tag style (2026-11-12): the remapped `--background`, `--line` and `--text-2`, no accent and no colour difference.

**Live demos** (2026-11-12). Two self-contained, same-origin pages in `cases/gaapt/demo/` run inside the case. The owner wrote them; their logic is not edited here.

| Value | Where / why |
|---|---|
| Live cover: render size `1440 × 1188` CSS px | `demo/dashboard.html#embed=cover` in an iframe over the cover poster (`.gp-cover-live`, `width`/`height` attributes). 1440 × 1188 is the poster's ratio (`cover.webp` 2400 × 1980 is the same view at 2400/1440), so the frame can sit on the poster 1:1 |
| Live cover: scale to frame | The script at the end of `index.html` sets `transform: scale(<poster width> / 1440)` from `transform-origin: 0 0`, updated by a `ResizeObserver`; the wrapper keeps the poster's box, so nothing below moves |
| Live cover: `≥ 1024` only | `matchMedia('(min-width: 1024px)')`. Below it the iframe is never created (no request for the demo) and the poster with its own caption is the cover; if the window narrows later, the iframe is hidden and the poster caption returns. At ≥1024 the caption reads "Live: remove a country or change the fiscal year." |
| Live cover: `200ms` fade | Opacity 0 → 1 with `--ease-hover` after the iframe's `load` event (hidden until then, so the poster covers the wait). None under reduced motion: `case.css` drops every transition there. A one-off value below `--dur-micro` because it only hides the poster → live hand-over, which shows the same view |
| Live cover: no scrollbars | The embed locks its own scroll (`overflow: hidden` on its root), so wheel input over the cover scrolls the page. Its globe is the only animated globe on the page and pauses itself when off screen |
| Table demo: starting height `820px` | `demo/table.html` in Decision 03 (`.gp-demo`, `height` attribute): close to its first render (~802px), so the panel barely moves when the real height arrives |
| Table demo: height follows content | The demo posts `{gaaptDemoHeight: n}` to the parent after every render. The page accepts it only from that iframe's `contentWindow` and sets the frame to the demo's body height (read directly, since the frame is same-origin; `n` is the fallback), so the frame grows and shrinks with the table and never scrolls inside. Below 768 the table scrolls sideways inside the frame |

**Posters.** `cover.webp` and `bridge-after.webp` are rendered from the same `demo/dashboard.html` (data model v2) at 2× (`#embed=cover` at 1440 × 1188, `#shot=bridges` at 1440 × 600), so the poster and the live cover show the same numbers.

**Rules.** Fonts unchanged (Onest + Geist Mono), so the case still belongs to the portfolio. No colours beyond this table. Text never below `--gp-text-3`.

### 5.9 NXP case theme
The NXP case (`cases/nxp/`, added 2026-11-13; v3 2026-11-13: shell restored, cube behind the body only; v4: cube from the first pixel of the body, section 03 diagrams) has a pure-black body with the product's key visual, a dark cube lit by teal edges, as a live full-screen background behind it. Scope: `body.case-nxp` and `main.nxp`, styles in `cases/nxp/nxp.css`, the animation in `cases/nxp/cube.js`, both linked only from `cases/nxp/index.html` (CSS after `../shared/case.css`, JS after `../shared/case.js`). `cases/shared/` and the template are unchanged; header, intro sheet, chips and end block are the usual §4.17 shell, identical to every other case.

**How it differs from GAAPT (§5.8).** GAAPT is a lighter teal-graphite body with near-black screenshots on mats and every block in a panel. NXP is pure black with the cube living behind the whole page; screenshots sit straight on the black inside a teal hairline, and the summary and outcomes stay on plain rules.

**Layering** (≥1024, top to bottom of the page):
1. Header + intro: the unchanged `.ink` sheet with rounded bottom corners. No cube behind it.
2. `main.nxp`: transparent on `body.case-nxp` (`--nx-bg` `#000`). It holds the cube layer `.nx-cube` as its first child, always at `--nx-cube-dim` (no scroll fade), so the cube already shows in the gap right under the intro sheet: fixed, full viewport, `--z-bg`, `aria-hidden`, with `.nx-cube-art` inside (the cover image `nxp-cover.webp`, 1472 × 840, at full viewport height in its own ratio, centred on `--nx-cube-x`, and the `cube.js` canvas on top; the image's black edges meet the black page, so the box needs no mask). `main.nxp` has `clip-path: inset(0)`, which clips its fixed descendants too, so the layer only ever shows inside the body's box, never over the intro or the end block. Every other child of `main` sits above the layer (`position:relative`, `--z-content`).
3. End block: the unchanged `.ink` sheet.

Below 1024 the same layer is a static image at the top of the body (`position:absolute`, `--nx-cube-h-sm` tall, centred, `--nx-cube-dim`), behind the summary; no canvas, and `cube.js` does not run its loop.

**Tokens** (on `.case-nxp`, used only on this page). Contrast ratios: see the table below.

| Token | Value | Where / why |
|---|---|---|
| `--nx-bg` | `#000000` | Page background: body, and the base every sheet sits on |
| `--nx-surface` | `#131D1C` | Cards (one step off black) |
| `--nx-surface-2` | `#1A2625` | Placeholder boxes, if any return |
| `--nx-text` | `#E4EDEB` | Primary text in `main` |
| `--nx-text-2` | `#A6B5B2` | Secondary text: leads, captions, labels, card bodies |
| `--nx-text-3` | `#8A9C98` | Tertiary text, mapped for completeness; the minimum for any text in `main` |
| `--nx-line` | `rgba(255,255,255,.08)` | Summary and outcome rules, card borders |
| `--nx-accent` | `#2CCFBF` | The cube's teal: links, focus ring (in `main` and on the skip link), canvas glow and particles. One teal only |
| `--nx-frame-line` | `rgba(44,207,191,.15)` | 1px figure frame. Frames are transparent, no mat: screenshots sit on the black page |
| `--nx-cube-x` | `72%` | Horizontal centre of the cube art box: the cube sits on the right half of the body |
| `--nx-cube-h-sm` | `28rem` | Below 1024: height of the static cube at the top of the body (behind the summary) |
| `--nx-cube-dim` | `.18` | Layer opacity behind body text. Chosen so the brightest possible layer pixel (white) is `#2E2E2E` and `--nx-text-3` keeps 4.71:1; `.20` would give 4.39 |
| `--nx-cut` | `.875rem` | The UI's cut corner (top right, from the cube's blocks), on diagram blocks, tiles and frames |
| `--nx-dg-frame` | `rgba(44,207,191,.45)` | Diagram block and tile outlines |
| `--nx-dg-fill` | `#061312` | Diagram block and tile fill: opaque, so diagram text never depends on the cube behind |
| `--nx-dg-fill-2` | `#0A2522` | The "added" tile in diagram B (with an `--nx-accent` outline) |
| `--nx-dg-draw` | `1200ms` | Diagram A: the timeline line draws left to right (`--ease-line`) |
| `--nx-dg-step` | `400ms` | Diagram A: one week of the line (`--nx-dg-draw` / 3); each week and marker appears as the line reaches it. Diagram B: tiles slide in at half this step |

**Z-index.** `.nx-cube` uses `--z-bg`; the other children of `main.nxp` use `--z-content`. Both are inside `main`'s own stacking context (from `clip-path`). No new z values.

**Mapping** inside `main.nxp` (as §5.8): `--background` → `--nx-bg`; `--surface` → `--nx-surface`; `--surface-2` → `--nx-surface-2`; `--surface-soft` → `rgba(19,29,28,.6)`; `--foreground` / `--text` → `--nx-text`; `--text-2` → `--nx-text-2`; `--text-3` → `--nx-text-3`; `--line` → `--nx-line`; `--border-ctl` → `rgba(255,255,255,.3)` (the dashed Todo border, decorative); `--accent` and `--ring-light` → `--nx-accent`. `main.nxp` also sets `color:var(--text)`, `color-scheme:dark`, `position:relative` and `clip-path:inset(0)`; it has no background, so the layer shows through.

**Selectors overridden beyond variables:** `.cb-frame` (transparent, `1px --nx-frame-line`); `.cb-card` (`--nx-surface` fill); `main.nxp>:not(.nx-cube)` (above the layer); `body.case-nxp .skip:focus-visible` (ring `--nx-accent`). No shell selector is overridden.

**Scoped exception: accent.** The global `--accent` `#4f5bd5` is 3.8:1 on `#000` and fails for links, so inside this case it is `--nx-accent` (10.78:1). D1/D7 still hold for the portfolio shell.

**Tags.** Neutral §4.17 style through the remapped variables: no teal, no colour difference.

**Live cube** (`cube.js`, effect constants in its `FX` object, §5.3):

| Constant | Value | Where / why |
|---|---|---|
| `points` | 19 glow centres, fractions of the image | Measured from `nxp-cover.webp` (teal cores on the cube's edges and vertices), so the pulses sit on the image's own lights |
| `pulse` | period `4200ms`, radius `.011` of the box width, grows `×1.6`, alpha `.15`–`.7`, random phase per point | Slow, unsynchronised breathing of the edge lights; additive (`lighter`), so a pulse can never exceed white |
| `particles` | `40`, size `.6`–`1.8` CSS px, alpha `.2`–`.55` with a `1400ms` twinkle, drift up at `.006` of the box height per second | Dust in the light; tiny and dim enough to read as texture, not motion |
| `parallax` | max `12px`, eased at `.06` per frame | Follows a mouse pointer only (`pointerType === 'mouse'`) |
| `breathe` | scale `1.00`–`1.03`, period `16000ms` | On the art box (`transform`, composited) |
| `dpr` | `1.5` max | Canvas resolution cap: sharp enough at the glow sizes, half the fill cost of 2× (≈0.14ms per frame measured at 1440) |

- **Opacity:** constant `--nx-cube-dim`, set in CSS. No scroll fade. The cube is never brighter than `--nx-cube-dim`.
- **Pauses:** the canvas loop stops while the tab is hidden (`visibilitychange`) and while the layer is off (<1024, `matchMedia` change).
- **Reduced motion:** static image only; `cube.js` never starts the loop and the canvas is hidden.

**Section 03 diagrams** (HTML/CSS, no raster images; styles in `nxp.css` under `.nx-dg`, reveal in `cases/nxp/diagrams.js`):
- **Language:** black, teal lines (`--nx-accent`), opaque cut-corner blocks (`.nx-cut`: a `--nx-dg-frame` outline under a `--nx-dg-fill` fill, both clipped to the cut shape), Geist Mono caps for labels (`.t-mono`, in `--nx-accent`), Onest for text (`.t-body-sm`, `--nx-text`).
- **A · Lean UX process** (`.nx-process`, replaces the Todo box): full bleed (edge to edge), content inside `90rem` with the shell gutter. Three equal week columns, each a block (week label + activities from the copy) under a loop icon labelled BUILD · REVIEW · ADJUST; one teal line under the columns, edge to edge, with a tick from each block; a diamond marker labelled CLIENT ALIGNMENT on the line between weeks 1–2 and 2–3. Below 768: a vertical timeline (line on the left in the gutter, diamonds on it between the blocks).
- **B · How a use case is built** (`.nx-build`, after the workshop paragraph): shared components (three tiles) → arrow → frame USE CASE · INTELLIGENT RETURNS (`--nx-accent` outline on `#000`) holding REFERENCE IMPLEMENTATION · RETAIL (two tiles) and, on a short teal branch below, APPAREL IMPLEMENTATION (the same two tiles tagged REUSED, plus the ADDED tile on `--nx-dg-fill-2`). Caption as a §4.17 figcaption. Below 768: stacked, arrow turned down.
- **Motion:** `diagrams.js` adds `.nx-anim` (hidden start state) and `.is-in` once a diagram is 30% in view (IntersectionObserver, once). A: the line scales from `0` (left origin; top origin when vertical) over `--nx-dg-draw`, weeks and markers fade up `.75rem` with `--dur-item` `--ease-spring`, delayed `--i × --nx-dg-step`. B: the five implementation tiles slide in from `-1.5rem` with `--dur-item` `--ease-spring`, delayed `--i × --nx-dg-step / 2`. Reduced motion or no IntersectionObserver: no classes, the diagrams are static.
- **Text alternative:** each diagram's art is `aria-hidden`; a visually hidden list (`.nx-sr`) carries the same content (A: one item per week with its activities, the loop and the alignment; B: components, reference implementation, apparel branch). Figure A has an `aria-label`; B keeps its visible caption.

**Contrast** (WCAG 2.x). Body numbers use the worst case anywhere in the viewport: a white layer pixel at `--nx-cube-dim` = `#2E2E2E` (the glow is additive, so it cannot exceed white). The intro and end block are the unchanged `.ink` sheets: §2.1 ratios apply, nothing sits behind them.

| Text | `#000` | Layer peak at `.18` | `--nx-surface` | `--nx-surface-2` |
|---|---|---|---|---|
| `--nx-text` | 17.61 | 11.39 | 14.43 | 13.07 |
| `--nx-text-2` | 9.87 | 6.38 | 8.09 | 7.33 |
| `--nx-text-3` | 7.29 | 4.71 | 5.97 | 5.41 |
| `--nx-accent` | 10.78 | 6.97 | 8.84 | 8.00 |

| Diagram text | Background | Ratio |
|---|---|---|
| `--nx-text` (activities, tile names) | `--nx-dg-fill` / `--nx-dg-fill-2` | 15.87 / 13.54 |
| `--nx-accent` labels inside blocks and tiles | `--nx-dg-fill` / `--nx-dg-fill-2` | 9.72 / 8.29 |
| `--nx-accent` labels over the cube layer (loop, CLIENT ALIGNMENT, SHARED COMPONENTS) | layer peak `#2E2E2E` | 6.97 |
| `--nx-accent` frame labels | `#000` (frame fill) | 10.78 |

All pass 4.5:1. Non-text: the screenshot frame hairline and the diagram outlines (`--nx-dg-frame`, 2.87:1 on the fill) are decorative; the meaningful lines (timeline, markers, arrow, branch, the ADDED outline) are `--nx-accent`, 6.97:1 even over the layer peak.

**Rules.** Fonts unchanged (Onest + Geist Mono). No colours beyond this table. Text in `main` never below `--nx-text-3`; never raise `--nx-cube-dim` above `.18` without re-checking `--nx-text-3`. No `--nx-*` outside `cases/nxp/`. The cube layer is decorative: no alt text, no focus, no pointer events.

### 5.10 TrashOut case theme
The TrashOut case (`cases/trashout/`, added 2026-11-27) is a port of the finished Figma case (file "Portfolio", frame "Desktop - 5"): a pure-black body that follows the Figma composition section by section. Scope: `body.case-trashout` and `main.trashout`, styles in `cases/trashout/trashout.css`, linked only from `cases/trashout/index.html` (before `shared/type.css`, as `nxp.css`). `cases/shared/` and the template are unchanged; header, intro sheet, chips and end block are the usual §4.17 shell.

**How it differs from GAAPT / NXP (§5.8, §5.9).** The body does **not** use the `.cb-*` components: the Figma case has its own language (section labels with a vertical line, a cover with a huge title over a photo, staggered screens, a CJM table, a type specimen), so every block has its own `.to-*` rule. The case is not rewritten: copy comes verbatim from `~/Documents/trashout_screens/trashout-copy.md`, layout from `LAYOUT-trashout.md` and `ref/*.png`.

**Images** (2026-11-27, v2): 34 WebP files in `cases/trashout/assets/`, made with cwebp 1.5.0 (`-q 94 -m 6 -sharp_yuv -af`, max 2400px wide, each ≤ 300 KB; `to-cover` and `to-cart` needed `-q 92` / `-q 90` to fit). Sources, names and alts: `~/Documents/trashout_screens/IMAGES-trashout.md`. Every `<img>` has `width`/`height` attributes (the file's pixel size) and takes its ratio from them (`.to-img`: `width:100%; height:auto`, or a token width); `loading="lazy" decoding="async"` on all but the cover (`fetchpriority="high"`). Total 1,924 KB; first load at 1440 ≈ 620 KB (cover, cart, fonts, CSS/JS). The scanning screen `to-scan.webp` is the screen area cut from `scanning-screen@2x` (584 × 1264 at 2x; that file is the whole Figma composite), laid over `to-scan-bg.webp` in a coded frame.

**Tokens** (on `.case-trashout`, used only on this page). Contrast ratios are on `#000` / `--to-font-band` bottom (`#262525`) / `--to-band-peak`.

| Token | Value | Where / why |
|---|---|---|
| `--to-bg` | `#000000` | Body background, as in Figma |
| `--to-text` | `#ffffff` | Primary text, label lines, process rules. 21 / 15.2 / 14.7 |
| `--to-text-2` | `rgba(255,255,255,.6)` | Secondary text: CJM cells. 7.4 / 6.4 / 6.3. The minimum for any text in `main` |
| `--to-line` | `rgba(255,255,255,.3)` | CJM row rules, scrollbars. Decorative |
| `--to-phone-line` | `#bfbfbf` | Phone frame outline (Figma's light-gray 1px frame). Decorative |
| `--to-band-peak` | `#2a2826` | The warm dark gray at the middle of the Figma bands (LAYOUT spec; the ref raster reads ~`#211f1f`) |
| `--to-band` | `linear-gradient(180deg, --to-bg, --to-band-peak 50%, --to-bg)` | Full-bleed band behind the eco-store screens (`::before`, 43.75rem tall) |
| `--to-font-band` | `linear-gradient(180deg, #55444400 0, #262525 100%)` | Full-bleed "Visual language" band, colours confirmed from `font-block.png`: `#554444` at the top, `#262525` at the bottom. The export fades in from black (its alpha ramps from 0), so the top stop is `#554444` at alpha 0; the bottom is a hard edge into black, as in ref 04 |
| `--to-scrim` | `linear-gradient(180deg, rgba(0,0,0,.7), transparent)` | Behind the Approach text laid over the top of the cart photo (≥1024). Measured on `to-cart.webp` (brightest photo pixel behind every glyph box, scrim composited): worst 5.59:1 at 1024, 5.76:1 at 1440 and 1920. Passes AA, so unchanged |
| `--to-sw-1` … `--to-sw-5` | `#3b3949` `#747373` `#ffffff` `#c0c0c0` `#101112` | App palette swatches, confirmed from `font-block.png` (2026-11-27) |
| `--to-font-spec` | `"Lato", "Helvetica Neue", Arial, sans-serif` | The app font, only in the "Visual language" specimen |
| `--to-t-hero` | `3.5rem` → `6rem` (640) → `9.375rem` (1024) | Cover title "TRASHOUT": 56 / 96 / 150px. Not below 56px (LAYOUT) |
| `--to-t-sub` | `2rem` → `3rem` (1024) | Cover subtitle "GARBAGE SORTING": 32 / 48px |
| `--to-t-label` | `1.25rem` | 20px: section labels and process column titles (Figma) |
| `--to-t-spec` | `10rem` → `16.875rem` (1024) | Outline "A" in the specimen: 160 / 270px |
| `--to-sec` | `5rem` → `7rem` (768) → `12.5rem` (1024) | Gap between sections: Figma's ~200px rhythm at 1440; the site's `5rem` / `7rem` below |
| `--to-col-2` / `--to-col-3` | `25%` / `63%` | Figma's text columns on the 1340 content: column 2 starts at 337px, column 3 at 848px. About, Approach overlay, cover (photo spans to column 3), swatch row 2 |
| `--to-label-line` | `2.75rem` | 44px vertical line of a section label (same value as `.totop`) |
| `--to-screen-w` | `16.25rem` | 260 × 562 screens (designed, categories, scan result, map, more screens) |
| `--to-eco-w` | `15rem` | 240 × 520 and 240 × 809 eco-store screens |
| `--to-hifi-w` / `--to-hifi-gap` | `12.5rem` / `1.75rem` | Hi-fi strip below 1024: middle screens 200px wide (height `12.5rem × 364/168` ≈ 433px), 28px gaps |
| `--to-u` | `calc(100vw / 1440)` | Hi-fi strip at ≥1024: one px of the 1440 Figma frame. Screens are `364 × --to-u` tall (01/08 119u wide, middle 168u), so the row is exactly the window width at any size |
| `--to-phone-r` / `--to-phone-pad` | `2.25rem` / `.75rem` | Phone frame: 36px outline radius, 12px from the screen. The screen inside uses `--r-card-sm` |
| `--to-swatch` | `3.125rem` | 50px swatches |
| Scan phone | `left:31.1%; top:4.65%; width:31.2%; padding:1%`, radii `11.5% / 5.6%` (frame) and `8.2% / 3.8%` (screen) | Position, black bezel and corners of the phone in the Figma scan composite, measured on `scanning-screen@2x` (bezel box 622,66 → 1245,1361 of 2000 × 1418; 36px outer corner). Percentages, so the phone scales with the photo |

**Mapping** inside `main.trashout` (for the few shared variables it touches): `--background` → `--to-bg`; `--text` → `--to-text`; `--text-2` → `--to-text-2`; `--line` → `--to-line`; `--ring-light` → `--to-text` (the global `--accent` ring is 3.8:1 on black). `body.case-trashout .skip:focus-visible` uses `--to-text` too. `main.trashout` sets `color-scheme:dark`.

**Type.** Onest (site) for all body text, through `.t-body` / `.t-body-sm` / `.t-mono` plus the case tokens above. Lato only inside the specimen (two own fonts per case, §4.17: Onest is the site font, Lato the project font). The page requests Onest **300** in addition to 400–600, for the cover title and subtitle only. `.to-h` = `.t-body` at weight 500 ("Instruments", "Approach").

**Scoped exceptions** (this page only):
- **Uppercase Onest.** The cover title and subtitle are uppercase Onest 300 (`text-transform`, the source text stays "TrashOut" / "Garbage sorting"), because the Figma cover is set that way. §2.2's "no Onest text is uppercase" still holds everywhere else.
- **`vw` sizes (hi-fi strip only).** §2.3 T7 keeps `vw` out of component sizes; the strip at ≥1024 is sized in `--to-u` on purpose, so it spans the window edge to edge like the Figma frame (Liza, 2026-11-27). Where a browser shows classic scrollbars, `100vw` includes the scrollbar, so screen 08 slides under it by the scrollbar width (`body` clips the overflow).
- **Spacing beyond the scale:** `--to-sec` `12.5rem`, and composition offsets taken from the Figma frame at ≥1024 only: cover photo `-4.5rem` under the title, subtitle at `left:64%; top:32%` of the photo; IA tree `-6rem` over the photo and `6.5rem` in; categories offsets `21rem` / `35rem`; eco-store offsets `1rem` / `13rem` / `47.75rem` and `6rem` left shift; swatch rows `17%` / `--to-col-3`.

**Blocks** (top to bottom; ≥1024 composition, then the stacked fallback):
1. **Cover** `.to-cover`: meta row (3 items, `space-between`), title over the photo (`--z-raised`), subtitle across the photo's right edge, "Instruments" list at column 3 aligned to the photo bottom. Below 1024: title, subtitle, photo, list.
2. **About + Approach** `.to-about`: label | text (`27.125rem` measure) | "Approach"; then the cart photo with the approach text over its top on `--to-scrim`, in the same three columns. Below 1024 the text sits above the photo.
3. **Design process**: label + note at column 3 of a 4-column grid; four columns (title, `1px --to-text` rule, list). 2 columns from 640, 4 from 1024.
4. **CJM** `.to-cjm`: a real `<table>` (`caption` for screen readers, `th scope`), no cell borders, `1px --to-line` rules between rows, `.t-body-sm`. Below 1024 it scrolls sideways (min `60rem`) inside a focusable region.
5. **Information architecture** `.to-ia-art`: bin photo `692 × 499` top right, bleeding off the right edge, the transparent IA tree over its lower part (`--z-raised`), also bleeding right. Below 1024: stacked.
6. **Hi-fi strip** `.to-strip`: ≥1024 no scroll, one row `100vw` wide, `justify-content:space-between`, 01 flush to the left window edge and 08 to the right (both are cropped exports). Every screen has the same height and its width from its own ratio (02 and 07 are 334px, not 336px, exports). Below 1024: a full-bleed scroll strip starting at the window edge, middle screens 200px wide, edge screens the same height.
7. **Visual language** `.to-font`: full-bleed `--to-font-band`, outline "A" (`-webkit-text-stroke:1px`, solid fill where unsupported) with "Lato" caption, two offset swatch rows (hex in visually hidden text).
8. **Designed screens / Map**: label left, phone frame centred in the same row (`1fr auto 1fr`); three phones below for Designed.
9. **Categories / Eco-store** `.to-stagger`: flex row with per-item top offsets; items shrink (`flex:0 1 <width>`) so nothing overflows at 1024. Below 1024: a 2-up grid.
10. **Scan** `.to-scan`: photo flush to the left viewport edge with the scanning screen in a black-bezel phone on it (`.to-phone--scan`), mirrored label (line on the right), text and result screen on the right. Below 1024: label (line on the left), text, screen, photo.
11. **More screens**: 3 + 4 screens, centred (`4rem` / `6rem` gaps). Below 1024: 2-up grid.

**Rules.** No colours beyond this table. Text in `main` never below `--to-text-2`; minimum 12px, reading text 14px+. No `.cb-*` component is restyled here. No `--to-*` outside `cases/trashout/`. Re-measure the Approach contrast whenever `to-cart.webp` or `--to-scrim` changes.

### 5.11 Recruiting platform case theme
The Recruiting platform case (`cases/recruiting-platform/`, added 2026-11-28) is a port of the finished Figma case (file "Portfolio", frame "Behance", 1440 × 11885): full-bleed bands (warm, light gray, near-black, white) that follow the Figma composition section by section. Scope: `body.case-rp` and `main.rp`, styles in `cases/recruiting-platform/rp.css`, linked only from `cases/recruiting-platform/index.html` (before `shared/type.css`, as `trashout.css`). `cases/shared/` and the template are unchanged; header, intro sheet, chips and end block are the usual §4.17 shell. The old `cases/recruiting-platform.html` is a redirect to `cases/recruiting-platform/` (2026-11-28, same pattern as `cases/trashout.html`). Homepage: the live Recruiting platform card is second in Other projects, after TrashOut; TrashOut's end block links to it as the next case.

**How it differs from TrashOut (§5.10).** Same process (Figma port, no `.cb-*` components, every block its own `.rp-*` rule), but the body is not one colour: four bands, top to bottom, with the "Designed screens" image straddling the dark → white boundary. Copy comes verbatim from `~/Documents/recruiting-platform_screens/recruiting-platform-copy.md`, layout from `LAYOUT-recruiting-platform.md` and `ref/01…06-*.png`. The client and the sample company are never named in text, alt or file names; their logos stay inside the screens as in Figma.

**Images** (2026-11-28): 14 WebP files in `cases/recruiting-platform/assets/`, made with cwebp 1.5.0 (`-q 94 -m 6 -sharp_yuv -af`, max 2400px wide; only the cover was resized, 2592 → 2400). Each ≤ 300 KB (largest `rp-hypotheses` 273 KB), total 1,261 KB. `rp-process-word.webp` (from `ref/DesignProcess-.png`, 2880 × 520 with alpha, resized to 2400 × 434, alpha kept, 73 KB) is the Design process background word. First load at 1440 ≈ 340 KB (cover, process thumbnail, fonts, CSS/JS). Sources, names and alts: `~/Documents/recruiting-platform_screens/IMAGES-recruiting-platform.md`. Every `<img>` has `width`/`height` attributes (the file's pixel size) and `.rp-img` (`width:100%; height:auto`); `loading="lazy" decoding="async"` on all but the cover (`fetchpriority="high"`). The process thumbnail and the background word are decorative (`alt=""`; the word also `aria-hidden`). Screens already include their device frame; no coded frames.

**Tokens** (on `.case-rp`, used only on this page).

| Token | Value | Where / why |
|---|---|---|
| `--rp-warm` | `#f0ebe9` | Cover + About band (Figma). Also the top half of `body.case-rp`'s background, so the area behind the intro sheet's rounded corners matches the band below it |
| `--rp-gray` | `#f6f6f6` | Design process band (Figma) |
| `--rp-dark` | `#080a10` | Persona → Designed screens band (Figma near-black). Text in it uses `--on-ink` (19.8:1) / `--on-ink-2` (9.6:1) |
| `--rp-white` | `#ffffff` | Steps → Pop-up band; bottom half of `body.case-rp`'s background (behind the end block's top corners); the white area under the Designed screens image |
| `--rp-sw-1` … `--rp-sw-4` | `#1c2321` `#949796` `#e3dff2` `#158d45` | Product palette swatches (brief); the last one is the 429 × 46 green bar. Hex values are visually hidden text |
| `--rp-font-label` | `"Playfair Display", Georgia, serif` | Italic 400: section labels and the serif headings (Persona, CJM, Product hypotheses, Steps) |
| `--rp-font-spec` | `"Poppins", "Helvetica Neue", Arial, sans-serif` | The product font, weight 200 as an outline, only in the font specimen |
| `--rp-t-label` | `1.25rem` | 20px small labels (About, Study, Font, Color palette, Vacancy check screen, Mobile Adaptive, Pop-Up Window) and the plain "Mobile Adaptive" |
| `--rp-t-label-md` | `1.5rem` → `2rem` (1024) | 24 / 32px: Persona, Product hypotheses |
| `--rp-t-label-lg` | `2rem` → `3rem` (1024) | 32 / 48px: CJM |
| `--rp-t-steps` | `2rem` → `2.5rem` (1024) | 32 / 40px: Steps for vacancy posting (two lines at ≥1024, break after "for" via `.rp-br`) |
| `--rp-t-lead` | `1.125rem` → `1.5rem` (1024) | 18 / 24px large body text (About, process items, persona, steps paragraph), line-height 1.35 (process lists 1.75 = Figma's 42px step) |
| `--rp-t-stage` | `2rem` → `3rem` (1024) | 32 / 48px process stage list (Study … Design) |
| `--rp-t-display` | `2.5rem` → `4rem` (1024) | 40 / 64px "Designed screens" |
| `--rp-t-spec` | `4.5rem` → `6.25rem` (1024) | 72 / 100px Poppins specimen |
| `--rp-content` | `81rem` | 1296px Figma content width. `.shell.rp-shell` caps `.shell` at `--rp-content + 4rem`, so at 1440 the content starts at x 72 like the frame. **Scoped to the `.rp` body only** (Liza, 2026-11-28): `.rp-shell` is set only on the containers inside `main.rp`; the header, intro sheet and end block keep the normal `.shell` width (§4.17) |
| `--rp-sec` | `5rem` → `7rem` (768) → `10rem` (1024) | Gap between blocks; at ≥1024 most gaps are the Figma distances instead (see exceptions) |
| `--rp-col-2` / `--rp-col-3` | `38.12%` / `76.16%` | Figma columns at x 566 / 1059 of the 1296 content |
| `--rp-col-about` / `--rp-col-mid` | `36.5%` / `50.77%` | x 545 (About text) and x 730 (hypotheses label and cards) |
| `--rp-star` | `6.25rem` | 100px decorative stars |
| `--rp-phone-w` | `20rem` | 320px mobile screens (max width, centred below 1024) |

**Mapping.** Inside `.rp-band--dark`: `--text` → `--on-ink`, `--text-2` → `--on-ink-2`, `--ring-light` → `--ring-ink`, `color-scheme:dark`. Light bands use the site `--text`. The CJM scroll region's focus ring is `--ring-ink`.

**Type.** Onest (site) for all body text, replacing Figma's Roboto / Poppins body text. Own fonts (two, §4.17): Playfair Display Italic 400 for labels and serif headings, Poppins 200 only in the specimen. The page requests Onest 400–600 like the template (the background word is an image, so Onest 300 is not loaded). CJM cell text `.875rem` (14px), stage names and row labels `.75rem` (12px, the minimum); hypotheses `.t-body-sm`.

**Scoped exceptions** (this page only):
- **Difference blend on the persona quote** (≥1024): the quote is set with `mix-blend-mode:difference` in `--on-ink`, so it reads white over the dark band and near-black where it crosses the light photo, exactly as the Figma frame does. `.rp-persona-art` is `isolation:isolate`. Below 1024 there is no overlap and no blend.
- **Spacing beyond the scale** (≥1024 only, accepted by Liza 2026-11-28), taken from the Figma frame: band paddings `9rem` / `10rem` (warm), `10.375rem` / `7.5rem` (gray), `5.5rem` (dark top); process column offsets `15.375rem` / `21rem`; CJM top `20.5rem`; persona art height `25.8125rem` with role `6.6875rem` and quote `1.625rem` from its top; About first-line indent `19.375rem`; hypotheses card rows `18.4375rem`; Designed screens `9.375rem` / `3.125rem`; background word at `top:18.8125rem`; percentage positions of the three overlapping step screens (`aspect-ratio:1296/1025` box, z-order step 3, step 1, step 2) and of the vacancy check, mobile and pop-up columns.
- **Body background split** `linear-gradient(--rp-warm 50%, --rp-white 50%)`: only visible behind the shell's rounded corners (the page is ~12,000px tall).
- **Designed screens boundary**: `.rp-designed-fig::before` paints `--rp-white` full-bleed from 17.76% (141/794) of the image height down, behind the image.

**Blocks** (top to bottom; ≥1024 composition, then the stacked fallback):
1. **Cover** `.rp-cover` (1296 × 809, square corners; logo and rules baked in) and **About** (label | text at `--rp-col-about`, first line indented). Star at (72, 1366) straddles into the gray band.
2. **Design process** `.rp-process`: visually hidden `h2`; background word `.rp-bigword`, an image (`rp-process-word.webp`, letters already cropped at both sides) at `left:0; width:100%` of the full-bleed band, i.e. the viewport edge to edge at every width, `height:auto`, top at y 1717 of the frame (`18.8125rem` into the band; `7rem` below 1024), behind the stage list (`.shell` is `--z-decor`), clipped by the band's `overflow:hidden` so it never adds page scroll; stage list at x 895 with the thumbnail; three staggered columns (`.rp-pcol--1/2/3`); "01" `.rp-pnum` is the last child of `.rp-pcols`: at ≥1024 it sits in column 1, row 1, `align-self:end` (the bottom of column 1), below 1024 it follows the Design column; star at (1246, 2180).
3. **Persona**: label | text; role "PM", quote and photo positioned in `.rp-persona-art`. Below 1024: text, role, quote, photo.
4. **CJM** `.rp-cjm`: a real `<table>` with `caption`, `th scope="col"` stage headers and `th scope="row"` row headers (both visually hidden, the row-header column is `width:0`); the visible stage name and row label repeated in each cell are `aria-hidden`. 1px `--on-ink` rules: top of each row, after the last row, between columns. `.rp-cjm` is `position:relative` so the hidden headers stay inside the scroller. Below 1024 it scrolls sideways (`min-width:64rem`) inside a focusable region. Row height: cells `min-height:16.25rem` (260) from 768, `10rem` (160) below 768 so mobile cells hold their text with little empty space.
5. **Product hypotheses**: "02" + label; photo (644) and a 2 × 2 grid of cards (1px top rule, three paragraphs). Below 1024: photo, then cards (2 columns from 640).
6. **Font** (outline Poppins, `-webkit-text-stroke:1px`, solid fill where unsupported) and **Color palette** (three 128px swatches + the green bar, at x 939). Below 640 the swatches are 88px.
7. **Designed screens**: centred heading, 1005px image across the dark → white boundary.
8. **Steps for vacancy posting**: "03" | heading | paragraph, then three overlapping screens. Below 1024: stacked in step order, max 30rem wide.
9. **Vacancy check**: desktop (685) left, plain "Mobile Adaptive" + mobile (227) at `--rp-col-3`. **Mobile Adaptive**: two 320px phones, top-aligned. **Pop-Up Window**: 600px image with its shadow. Not ported: "Thanks for watching", the non-commercial note, the Figma footer.

**Rules.** No colours beyond this table and the §2.0 `--on-ink*` tokens. Minimum 12px for any text, 14px for reading text. Stars are inline SVG (`<symbol id="rp-star">`, stroke only, `aria-hidden`), hidden below 768. No `--rp-*` outside `cases/recruiting-platform/`.

---

## 6. Accessibility rules

- **Focus ring:** `--ring-light` on light, `--ring-ink` on ink. Both are ≥ 3:1 (§2.1). Focus-visible mirrors hover (§3).
- **Menu and modal (T10):**
  - On open, focus moves inside: the menu goes to its first link, the modal to the Name field
  - Tab and Shift+Tab are trapped inside
  - `Esc` closes
  - On close, focus returns to the element that opened it
  - The background is inert while open
- **`aria-current`:** updates on navigation and when a section enters view (T10).
- **Carousel (T10):**
  - Prev/next are focusable buttons; `←`/`→` work while focus is inside the carousel group
  - The live region announces the new item
  - Clicking the card body is only a pointer shortcut; the keyboard path is the buttons and arrow keys
- **Form:**
  - Labels are tied to fields
  - Errors per §3
  - The submit button is disabled while sending
- **Skip link:** kept (v0).

---

## 7. Inconsistencies & open questions

§7.0 (status of resolved v0 items) moved to [docs/DESIGN-history.md](docs/DESIGN-history.md#7-intro-and-70-status-of-v0-items).

### 7.1 Open questions

| # | Question |
|---|---|
| Q1 | ~~Geist Mono trial (D2)~~ **Resolved 2026-11-05:** Geist Mono stays, for `mono` and `stat` (§2.2). |
| Q2 | **Other accent uses:** v0 also uses `--accent` for the LinkedIn `.soc.a` background and the modal `.mh .k` dot. D1 lists only links, the focus ring and the band word. Keep these, or move them to `--ink`/`--text`? |
| Q3 | **Holo-tinted icons:** brand icon (`--holo-2` on ink), dark-hero rating stars (`--holo-1`), success badge icon. D1 bans holo as *text*. Are icons allowed, or should they become `--on-ink`? |
| Q4 | ~~`--error` color~~ **Resolved 2026-11-04 (D7):** `#b42318`, 6.57:1 on white. |
| Q5 | **Hero text contrast over the photo:** to be measured visually in Stage 3. |
| Q6 | **`--dur-surface` 450ms** for card/row hover: T6 sets micro-hover to 300ms but says nothing about large surfaces. Keep 450ms or unify to 300ms? |
| Q7 | **Heading line stagger:** 120ms proposed (v0 used 100 and 120). Confirm. |
| Q8 | **Root scale above 1920px:** cap at `21.3333px` (2880px viewport) is proposed. Confirm or remove the cap. |
| Q9 | **Loader not visible (D4):** see backlog #27. Under reduced motion, should the loader show a static `100` frame briefly, or skip? |
| Q10 | **Stats panel:** D6 lists the `--ink` blocks as hero, case cards, footer, menu and loader. The stats panel is `--ink` in v0. Is it one more allowed ink block, or should it move to a light surface? v1 keeps it on `--ink` until answered. |

---

## 8. Stage 3 backlog

Open debt: homepage (`/index.html`) gaps against v1, as listed on 2026-11-27. Numbers match the original backlog, which is cited elsewhere as "backlog #N"; full step-by-step text, done items (#12, #18) and done parts are in [docs/DESIGN-history.md](docs/DESIGN-history.md#8-stage-3-backlog-full-original-incl-done-items-12-18-and-done-parts-of-14-21-27). Check each item against the code before working on it.

1. **Token block.** Use the §2.0 block in `:root`; remove `--muted` and `--hero-to`.
2. **Remove the light variant (D6).** Fold `#home.dark` / `header.top.dark` into the base, delete light-only declarations, drop the `dark` classes.
3. **Text tokens on light (T1).** `rgba(17,17,17,…)` text → `--text-2`/`--text-3`; `#111` → `--text`; `.stmt h2 .g` and `.srow .ix` → `--text-2`.
4. **Text tokens on ink (T2).** `#fff` and white alphas → `--on-ink*` (loader, `.wc`, `.stats`, footer, `#nav`, hero).
5. **Borders (T4).** Fields `--border-ctl`; outline pill and round buttons on ink `--border-on-ink`; dividers `--line`/`--line-on-ink`.
6. **Glass and surfaces (T5).** `.chip`, `.menu-btn`, `.hcard`, `.pane` → `--glass-rest`/`--glass-hover`; field bg and band last pill → `--surface-soft`.
7. **Holo gradient (T5).** `.bt.h`, `.wc .mark span`, `.fill` use `var(--holo-gradient)`.
8. **Shadows, blur, z-index, radius (T5).** Literals → `--shadow-*`, `--ring-hairline`, `--blur-*`, `--z-*`; `--r-card` on loader, `#home`, footer corners.
9. **Hero background (D6).** `#home{background:var(--ink)}`.
10. **Holo never as text (D1).** `#nav .nl … :hover small` → `--on-ink`; no `color:var(--holo-*)` on text (icons per Q3).
11. **Watermark sizes (T7).** Hero `.wm` stays; size `.wm` and `.fwm` in rem only.
13. **Band (D5).** Last word `--accent` on `--surface-soft`; no `.bt:hover`, no `data-holo` on `.bt`; `cursor:default`.
14. **Fonts (D2), remainder.** Case-meta copy as role · dates · platform.
15. **Easing (T6).** Entrances on `--ease-spring`; remove `ease-out` and untokenised transitions.
16. **Durations (T6).** Overlays 400ms, micro-hovers 300ms, field focus 300ms; matching JS `setTimeout`s.
17. **Stagger (T6).** Lists at 80ms steps; heading lines 120ms (Q7).
19. **Spacing and units (T7).** Loader brand gap `.6rem` → `.5rem`; `.prog` width rem-only.
20. **States (T9).** All hovers in `@media (hover:hover)`; `:focus-visible` mirrors + ring; `:active` scale; disabled styles; field errors; `#send` disabled while sending.
21. **Dialogs (T10), remainder.** Menu (`openNav`/`closeNav`): store opener, move focus in, trap Tab, `inert` background, restore focus, keep `Esc`.
22. **`aria-current` (T10).** Update from an IntersectionObserver and `data-go` clicks in `.pnav` and `#nav`.
23. **Carousel keyboard (T10).** `←`/`→` on `#carousel`, keep buttons, announce position ("1 of 3").
24. **Dead code.** Delete `placeholder()`, `holoize()`, `.upl` / `#photo` CSS and the light-variant CSS (#2).
25. **Effects config and droplet in the hero (T5, D3).** `FX` config, `hero`/`heroHolo` zones, `2*radius < FX.brush.radius`, droplet above the brush, droplet script in `cases/_template/`.
26. **Touch and reduced motion for the brush (D3, T11).** Gate LiquidReveal on non-touch; reduced motion shows final stats values and skips the scroll listener.
27. **Loader check (D4), remainder.** Reproduce on the original review setup; decide Q9.
28. **Visual contrast over the photo (Q5).** Measure hero text, glass chip/menu, `.hcard`; adjust the vignette, not tokens.
29. **Verification greps** after the edits: `rgba(17,17,17` only in the scrim; no `#111`, `--muted`, `ease-out`/bare `ease`, `vw` in component sizes, `color:var(--holo`; every `:hover` inside `@media (hover:hover)`.
