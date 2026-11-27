# CLAUDE.md

## Design system

The design system lives in [DESIGN.md](DESIGN.md) (currently v1, extracted from `prototype/index.html`).

- **Before any UI change** (HTML, CSS, JS that affects visuals or motion): read the DESIGN.md TOC, run `grep -n '^##' DESIGN.md` to find sections, read only the sections the task touches with offset/limit. Always include §2.0 and §7.1.
- **Files over 40 KB** (`index.html`, `cases/gaapt/demo/dashboard.html`): grep first, read by line range.
- **Use only its tokens**: colors, type scale, spacing, radii, shadows, blur, easing, durations and effect parameters, plus the component specs and effect rules it defines.
- **Do not introduce new values** (a new color, size, radius, duration, easing, z-index, effect constant) without first adding them to `DESIGN.md` in the same change, with where and why they are used.
- If a needed value conflicts with an item in "Inconsistencies & open questions", flag it to the user instead of picking one silently.

## Reports

- Screenshots in reports only when Liza asks.

## Parallel sessions

- One folder (worktree) per Claude Code session. Never run `git checkout` / `git switch` in a folder another session may use.
- **Active now:** `~/Documents/portfolio` on `portfolio-2`. Plus one read-only review worktree, `~/Documents/portfolio-site-v1` (detached at tag `site-v1`, see Releases).
- Before starting, every session checks `pwd` and the branch and reports them.
- New parallel work: `git worktree add ../portfolio-<slug> -b case/<slug> portfolio-2`, and list it under "Active now". Remove it from that list when retired.
- `case/design-digest` is closed (branch deleted); Digest work stays on `portfolio-2`.
- Untracked and ignored files (`assets/ref/`, `prototype/assets/src/`, source SVGs) are not in git and do not travel between worktrees. Backups live in `~/Documents/portfolio-assets-backup/`.
- Colleagues' doodle SVGs contain real names and photos: never copy them into the repo; only cropped, neutrally named WebP go into the build.
- Retire a worktree: status clean → branch pushed and merged → back up untracked/ignored files with a `shasum` check → `git worktree remove` (no `--force`) → `git worktree prune`, on this Mac only.
- One local server, started from the session's own folder; report its port and branch.
- Git diagnostics only from Claude Code on this Mac; remote/cloud tools see different paths and report false "prunable".

## Releases

- `main` is the live site (GitHub Pages, konovalova.store). Release by fast-forwarding `main` to `portfolio-2` (`git merge --ff-only`); never force-push.
- **Bump `?v=` on every release to main:** every local CSS and JS reference (`<link rel="stylesheet">`, `<script src>`) in `index.html`, `about/`, `cases/*/` and `cases/_template/` carries `?v=YYYYMMDD` (current: `20261127c`). Not images, fonts or external URLs.
- Backup of the pre-2.0 live site: tag `site-v1` (= `5c01b3a`). Rollback only if Liza asks: `git push origin site-v1:main --force`.
- **Old-site review worktree:** `~/Documents/portfolio-site-v1`, created with `git worktree add --detach ../portfolio-site-v1 site-v1`, served with `python3 -m http.server 8081` from that folder (the one allowed second local server). Read-only: never commit, check out a branch or edit there. Retire it with `git worktree remove ../portfolio-site-v1` (no `--force`) and `git worktree prune`.
