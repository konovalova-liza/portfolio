# Design system — history

Archived verbatim from `DESIGN.md` on 2026-11-27 (commit "Docs: DESIGN.md TOC, history split, read-by-section rule"). Nothing here is normative; the rules live in [DESIGN.md](../DESIGN.md). Relative `#…` links below point to sections of DESIGN.md.

## Old header

**Status: v1, approved 2026-11-03. Prototype not yet aligned, see Stage 3 backlog**

v1 is the **normative** spec. `prototype/index.html` (commit `320ad0d`) still follows the v0 extraction and differs from this document in the places listed in [§8 Stage 3 backlog](#8-stage-3-backlog).

How to read the doc:

- **(v0)** means a value carried over unchanged from the prototype.
- **(v1)** means a value introduced or changed by the decisions of 2026-11-03.
- **(proposed)** means a concrete value chosen to implement a decision. It is not an explicit decision and must be checked live in Stage 3.
- `Lnnn` line references point to `prototype/index.html` at `320ad0d`.
- **Homepage location (2026-11-13, launch prep):** the live homepage is the site root `index.html` (same content as the former `prototype/index.html`, paths for the root; hero images stay in `prototype/assets/`). `prototype/index.html` is now a redirect to `../` that keeps the URL hash. Mentions of `prototype/index.html` below refer to the homepage.


## D7 original row

| # | Area | Decision | Applied in |
|---|---|---|---|
| D7 | Contact modal (2026-11-04) | "Let's talk" opens a contact modal: Telegram and LinkedIn link pills, an "or send an email" divider, and a Name / Email / Message form sent via Formspree (demo mode while the endpoint is empty). **2026-11-27:** sent for real via Web3Forms; demo mode removed (§4.9). States are shown strictly one at a time. `--error:#b42318` is approved as the error color. | [§4.9](#49-contact-modal), [§2.1](#21-colors) |

## §7 intro and §7.0 Status of v0 items


Each v0 item (DESIGN.md §5 at commit `f2c53c5`) is either **Resolved → rule**, or left **Open**.

### 7.0 Status of v0 items

**5.1 Near-duplicate values**

| # | Item | Status |
|---|---|---|
| 1 | Two near-blacks `#111111` / `#0a0a0a`; `#111` hardcoded | **Resolved →** [T3, T1 §2.1](#21-colors) |
| 2 | Three near-identical greys (`--muted`, `.5`, `.45`) | **Resolved →** [`--text-2`/`--text-3` §2.1](#21-colors) |
| 3 | Alpha ladders too fine | **Resolved →** [text and on-ink tokens §2.0](#20-token-block) |
| 4 | `--line` with alpha (`rgba(230,229,226,.8/.7)`) | **Resolved →** [§2.0](#20-token-block): only the removed light header/hcard used them (D6); `--line-on-ink` covers dark |
| 5 | Surface alphas `.7/.6/.5` | **Resolved →** [`--surface-soft` §2.0](#20-token-block) |
| 6 | No glass token | **Resolved →** [`--glass-rest`/`--glass-hover` §2.1](#21-colors) |
| 7 | `--hero-to` misnamed flat background | **Resolved →** [§4.13](#413-hero): hero is `--ink`, token retired |
| 8 | Different easing for similar entrances; untokenised `ease-out` / `ease` | **Resolved →** [T6 §2.5](#25-motion) |
| 9 | Overlay durations `.4/.45/.5s` | **Resolved →** [`--dur-overlay` 400ms §2.5](#25-motion) |
| 10 | Hover durations `.3s`/`.35s` | **Resolved →** [`--dur-micro` 300ms §2.5](#25-motion) |
| 11 | Five stagger steps | **Resolved →** [`--stagger-list` 80ms §2.5](#25-motion) (heading lines: Q7) |
| 12 | Sheet corners `2rem` hardcoded | **Resolved →** [`--r-card` §2.4](#24-radii-borders-shadows-blur-z-index) |
| 13 | Gap `.6rem` | **Resolved →** [T7 §2.3](#23-spacing-scale-and-grid) (`.5rem`) |
| 14 | `min(13rem,16vw)` mixes vw/rem | **Resolved →** [T7 §2.3](#23-spacing-scale-and-grid) |

**5.2 Hardcoded instead of tokens**

| # | Item | Status |
|---|---|---|
| 15 | No `--on-ink` | **Resolved →** [T2 §2.1](#21-colors) |
| 16 | Holo gradient written three ways | **Resolved →** [`--holo-gradient` §2.0](#20-token-block) |
| 17 | Shadows, blur, z-index as literals | **Resolved →** [§2.4](#24-radii-borders-shadows-blur-z-index) |
| 18 | `holoize()` extra colors | **Resolved →** dead code removed ([backlog #24](#8-stage-3-backlog)) |
| 19 | Effect constants not centralised | **Resolved →** [`FX` §5.3](#53-effect-config-object) |

**5.3 Dead / orphan code**

| # | Item | Status |
|---|---|---|
| 20 | `placeholder()`, `holoize()` unused | **Resolved →** [backlog #24](#8-stage-3-backlog) |
| 21 | `.upl`, `#photo` orphan styles | **Resolved →** [backlog #24](#8-stage-3-backlog) |
| 22 | `aria-current` static | **Resolved →** [T10 §6](#6-accessibility-rules) |
| 23 | Light hero/header variant unused | **Resolved →** [D6](#1-decisions-log-2026-11-03): removed |

**5.4 Root scale**

| # | Item | Status |
|---|---|---|
| 24 | rem jumps at breakpoints | **Resolved →** [T8 §2.3](#23-spacing-scale-and-grid) |
| 25 | Breakpoint sizes compound with vw-scaled rem | **Resolved →** [T8 §2.3](#23-spacing-scale-and-grid): rem is constant below 1920, so only breakpoints scale |
| 26 | Is JS `grid()` needed | **Resolved →** [T8 §2.3](#23-spacing-scale-and-grid): removed |

**5.5 States and focus**

| # | Item | Status |
|---|---|---|
| 27 | No disabled state; Send not disabled | **Resolved →** [T9 §3](#3-interaction-states) |
| 28 | No active state | **Resolved →** [§3](#3-interaction-states) |
| 29 | Focus doesn't mirror hover | **Resolved →** [§3](#3-interaction-states) |
| 30 | Field `outline:none`, weak border | **Resolved →** [§3, §4.9, T4](#3-interaction-states) |
| 31 | Accent ring weak on ink | **Resolved →** [`--ring-ink` §2.1](#21-colors) |
| 32 | No error state | **Resolved →** [§3](#3-interaction-states), [§4.9](#49-contact-modal) |
| 33 | Dialog focus management | **Resolved →** [T10 §6](#6-accessibility-rules) |
| 34 | Carousel not keyboard-operable | **Resolved →** [T10 §6](#6-accessibility-rules) |
| 35 | Band pills have hover but aren't interactive | **Resolved →** [D5 §4.8](#48-band-research--design----ship): static |

**5.6 Hover and touch**

| # | Item | Status |
|---|---|---|
| 36 | Hovers not gated by `hover:hover` | **Resolved →** [§3](#3-interaction-states) |
| 37 | LiquidReveal on touch | **Resolved →** [D3 §5.1](#51-liquidreveal-hero-brush): off on coarse/touch |

**5.7 Reduced motion**

| # | Item | Status |
|---|---|---|
| 38 | Count-up animates under reduced motion | **Resolved →** [T11 §5.4](#54-reduced-motion) |
| 39 | Carousel swap under reduced motion | **Resolved →** no conflict, instant swap kept ([§5.4](#54-reduced-motion)) |

**5.8 Contrast**

| Item | Status |
|---|---|
| `.55/.5/.45/.4` ink text on white | **Resolved →** [`--text-2`/`--text-3` §2.1](#21-colors) |
| `--muted` | **Resolved →** retired |
| `--line` field borders 1.26 | **Resolved →** [`--border-ctl` T4](#24-radii-borders-shadows-blur-z-index) |
| "Ship" 2.26 | **Resolved →** [D5](#48-band-research--design----ship): `--accent` on `--surface-soft`, 5.21 |
| White `.45/.4/.3` on ink | **Resolved →** [`--on-ink-2`/`--on-ink-3` §2.1](#21-colors) |
| Text and glass **over the hero photo** | **Open** — needs a visual check ([backlog #28](#8-stage-3-backlog)) |

**5.9 v0 open questions**

| # | Question | Status |
|---|---|---|
| 40 | Is `--muted` the secondary token? | **Resolved →** T1, retired |
| 41 | Merge `--foreground`/`--ink`? | **Resolved →** T3, kept separate |
| 42 | Dark theme? | **Resolved →** D6, none |
| 43 | Canonical entrance easing | **Resolved →** T6, `--ease-spring` |
| 44 | Official list stagger | **Resolved →** T6, 80ms |

## §8 Stage 3 backlog (full original, incl. done items #12, #18 and done parts of #14, #21, #27)


Concrete edits to `prototype/index.html` that bring it to v1. Each item cites the rule it implements.

1. **Token block.** Replace `:root` (L9–19) with the §2.0 block. Remove `--muted` and `--hero-to`.
2. **Remove the light variant (D6).**
   - Fold the `#home.dark` / `header.top.dark` rules (L154–174) into the base selectors.
   - Delete the light-only base declarations they override (`.vig` light gradient, light `.hcard`/`.pane`, light `.chip`/`.menu-btn` glass, light `.eyebrow`/`.rating`/`.status` colors in the hero).
   - Drop the `dark` classes from `#home` and `#hdr`.
3. **Text tokens on light (T1).**
   - Replace every `rgba(17,17,17,.4–.7)` text color with `--text-2`, or `--text-3` only where the text is ≥24px or decorative.
   - Replace `#111` with `var(--text)`.
   - Replace `.stmt h2 .g`'s `--muted` with `--text-2`.
   - `.srow .ix` (`.875rem`) → `--text-2`.
4. **Text tokens on ink (T2).** Replace `#fff` with `--on-ink` and the white alphas with `--on-ink-2`/`--on-ink-3` across the loader, `.wc`, `.stats`, footer, `#nav`, hero.
5. **Borders (T4).**
   - Fields: `--border-ctl`.
   - Outline pill and `.xbtn`/`.chip`/`.menu-btn` on ink: `--border-on-ink`.
   - Dividers: `--line` / `--line-on-ink`.
6. **Glass and surfaces (T5).**
   - `.chip`, `.menu-btn`, `.hcard`, `.pane`: `--glass-rest`; hover `--glass-hover`.
   - Field bg and the band last pill: `--surface-soft`.
7. **Holo gradient (T5).** `.bt.h`, `.wc .mark span` and `.fill` use `var(--holo-gradient)`.
8. **Shadows, blur, z-index, radius (T5).**
   - Replace literals with `--shadow-*`, `--ring-hairline`, `--blur-*` and `--z-*`.
   - Use `--r-card` for the `#loader`, `#home` and `footer` sheet corners.
9. **Hero background (D6).** `#home{background:var(--ink)}`.
10. **Holo never as text (D1).** `#nav .nl button:hover small` changes from `--holo-1` to `--on-ink`. Then grep that no `color:var(--holo-*)` remains on a text element (icons per Q3).
11. **Watermark sizes (T7).** ~~Remove the hero watermark~~: reversed 2026-11-04, the hero `.wm` stays (§4.13). Size both `.wm` and `.fwm` in rem only.
12. **Move Toolkit to About.** *Done 2026-11-04 (§4.14).*
    - Move the `.partners` markup out of `.hrc` into `#about`.
    - Restyle it for light with `--text-2` and `--text-3` icons.
    - Drop the `data-hero` delay.
    - Re-check the hero right column with only `.hcard` in it.
13. **Band (D5).**
    - Last word color `--accent`, bg `--surface-soft`.
    - Remove `.bt:hover` and the `data-holo` attributes on `.bt`.
    - Ensure `cursor:default`.
    - Keep the words as placeholders.
14. **Fonts (D2).** *Done 2026-11-05 (§2.2):* Geist Mono 500/600 loads on the homepage; mono is on the eyebrow, `.mh .k`, the clock, `.wc .meta` and `.sg .n`; mono is 12px except `stat`. Still open: the case-meta copy (role · dates · platform).
    - Load Geist Mono from Google Fonts.
    - Add `--font-mono` to `.eyebrow`, `.mh .k`, `.chip .t`/`.chip .dt`, `.wc .meta` and `.sg .n`.
    - Rewrite the case meta content as role · dates · platform.
    - Reserve the final width on `.sg .n` (`min-width` in `ch`) and keep `tabular-nums`.
    - Verify that no mono text is larger than `.875rem` except `.sg .n`.
15. **Easing (T6).**
    - `.rv`, loader, carousel, nav links, `#nav`, `#modal` and `.panel` use `--ease-spring`.
    - Remove `ease-out` (L303) and every transition without an easing token (`.pnav`, `.menu-btn`, `.dots i`, `.al`, `#nav .nl small/span`, form fields).
16. **Durations (T6).**
    - Overlays: `#modal`, `#nav` and `.panel` at 400ms; nav links at 400ms.
    - Micro-hovers: change `.35s` and `.4s` (badge) to 300ms.
    - Field focus `.2s` → 300ms.
    - Update the JS `setTimeout`s that mirror these durations (modal reset 300 → keep ≥ 400, nav close delay).
17. **Stagger (T6).**
    - Lists at 80ms steps: cards and stats (0/80/160/240), band (0/80/160/240), nav links (0/80/160/240/320/400), services (already 80).
    - Heading lines at 120ms (Q7).
18. **Root scale (T8).** *Done 2026-11-05:* homepage and case pages share the clamp; `grid()` is deleted. Replace the media queries at L22–25 with the `clamp` from §2.3 and delete `grid()` with its resize listener (L607–610).
19. **Spacing and units (T7).** `#loader .brand` gap `.6rem` → `.5rem`. `.prog` width `min(22rem,72vw)` → rem-only (e.g. `width:100%; max-width:22rem`).
20. **States (T9).**
    - Wrap `.nb button:hover`, `.xbtn:hover`, `#nav .nl button:hover`, `#nav .bb button:hover`, `.mx:hover` (and any remaining hover) in `@media (hover:hover)`.
    - Add `:focus-visible` rules that mirror each hover, plus the ring (`--ring-light` / `--ring-ink`).
    - Add `:active` `scale(.98)` on pills and round buttons.
    - Add `:disabled` / `[aria-disabled]` styles.
    - Add the field error style and messages.
    - Set `disabled` on `#send` while "Sending…".
21. **Dialogs (T10).** *Modal done 2026-11-04 (§4.9); the menu remains.* In `openNav` and `openModal`: store the opener, move focus inside, trap Tab, make the background `inert`. In `closeNav` and `closeModal`: restore focus to the opener. Keep `Esc`.
22. **`aria-current` (T10).** Update it from an IntersectionObserver on the sections and on `data-go` clicks, in both `.pnav` and `#nav`.
23. **Carousel keyboard (T10).** Add `←`/`→` handling on `#carousel`. Keep prev/next buttons. Do not let the body click be the only path. Expose position ("1 of 3") to the live region.
24. **Dead code.** Delete `placeholder()` (L694–699), `holoize()` (L700–712), `.upl` and `#photo` CSS (L150–151), and the light-variant CSS (see #2).
25. **Effects config and droplet in the hero (T5, D3).**
    - Introduce `FX` (§5.3) and replace the scattered constants.
    - In `zone()`, return `hero` (16) / `heroHolo` (30) instead of `0` inside `#home`.
    - Assert `2*radius < FX.brush.radius`.
    - Confirm the droplet draws above the `#lrc` brush and the revealed color shows through.
    - Include the droplet script on case pages: add it to `cases/_template/` (§4.17), not per case.
26. **Touch and reduced motion for the brush (D3, T11).**
    - Gate the LiquidReveal `pointermove` and tick on `!coarse` and `pointerType!=='touch'`, keeping the static B/W photo.
    - Under reduced motion, set `.sg .n` to final values on load and skip the scroll listener.
27. **Loader check (D4).** *2026-11-04: doctype added and inline photos removed; the loader is visible from `000` in local checks.* Remaining: reproduce on the original review setup. Hypotheses to test:
    - a. `prefers-reduced-motion` was on, so `FILL` is 1ms and the fallback is 0ms.
    - b. The preview opened after the 1.3s run.
    - c. A `transitionend` race removed it early.

    Fix it so it is visible for its full fill in the normal case. Decide (Q9) whether reduced motion should show a static `100` frame briefly or skip.
28. **Visual contrast check over the photo (Q5).** Measure hero text, glass chip/menu and `.hcard` against the darkest/lightest photo regions, with and without the brush reveal. Adjust the vignette, not the tokens, if needed.
29. **Verification greps after the edits:**
    - `rgba(17,17,17` only in the modal scrim.
    - No `#111` or `--muted`.
    - No `ease-out` / bare `ease`.
    - No `vw` inside component sizes.
    - No `color:var(--holo`.
    - Every `:hover` inside `@media (hover:hover)`.
