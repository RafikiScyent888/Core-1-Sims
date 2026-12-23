# Core 1 Sims — project context

Read with `/root/.claude/CLAUDE.md`, which sets the rules and wins over this file: push to GitHub after each verified change,
AAA contrast on painted pixels, the royal palette, the program footer, Easier reading everywhere. Core 1 and Core 2 are separate
builds (the owner: "These are separate!"): nothing here is borrowed for Core 2, or from it.

## What this is

A static dashboard (`index.html`) of 15 A+ Core 1 (220-1201) hands-on sims, some single pages at the root, some in their own folder
with their pictures. `sim-common.js` draws the "Back to Dashboard" bar (`--simhub-h` holds its height; anything pinned at the top
moves down below it). `cwp-easier-reading.js` is the program's Easier reading button (shared key `cwp-easier-reading`), loaded at the
top of every page's head; the Wi-Fi Coverage Planner has its own Easier reading button on the same key and doesn't load it. The answer
key PDFs are the instructor's. GitHub Pages serves `main`.

## AAA contrast, footer, Easier reading, phones and outside code (13 December 2026)

The owner, 13 December 2026: "Yes, start on Core 1 Sims" (the accreditation fixes, sim collections first, after CySA+ and Security+).

- **Contrast.** Each changed page has `<style id="aaa-contrast">` just before `</head>`. The dashboard's six tiles had their words in
  65% black on bright tiles (3.8 to 5.6:1): now deep red, deep green, deep blue, yellow, deep orange and deep purple, the same six hues
  (white words over 7:1; dark words on the yellow), and a tile no longer lightens on hover (a yellow outline shows it instead).
  Workstation Build's muted words lighter. The Wi-Fi planner was already AAA with its styles loaded.
- **Footer.** `<footer id="cwp-footer">` with the program's full wording at the end of every sim (`<style id="cwp-footer-style">`, its
  own navy band); the dashboard's own footer now carries only the same words; the Wi-Fi planner already had them in its footer.
- **Easier reading** on every page (it had none). Its copy here (13 December 2026) lets clicks through its empty bar: the bar spans the
  top of the page, so it had been taking the clicks meant for PC Builder's "Instructions" and PC Diagnostic's "Scenario" buttons, pinned
  under it, and those panels never opened. The button also keeps its own size whatever a page sets for every button.
- **PC Diagnostic.** The open scenario starts below the "Scenario" button (it covered the first two lines), and that button is only as
  wide as its words (the page sets every button to 250px) and a little higher, so on a phone it sits clear of Easier reading and of
  the page's title.
- **Wi-Fi planner's header.** It sets its own `top` to the Back bar's height, and `sim-common.js` then moved it down by the bar's height
  again, so it sat 50px too low over the top of the floor plan (live since the bar came in). It is marked `data-simhub-moved` now, which
  `sim-common.js` leaves alone.
- **Phones.** Power Management's four columns, the printer's parts board and both RAID boards keep their size and scroll sideways in
  their own area under 960, 840 and 860px (the pages had run off both edges); WAP Installation's sidebar and tabs stack under 900px.
- **Outside code.** The Wi-Fi planner fetched Tailwind's play script, Font Awesome and Google's Inter at every visit. Now all three are
  in `vendor/`: `wifi-planner-tailwind.css` is Tailwind 3.4.19 compiled once for that page; rebuild it from the repository root after
  changing the page's classes with `npx tailwindcss@3.4.19 -c tools/tailwind/tw.config.js -i tools/tailwind/tw.in.css -o
  vendor/wifi-planner-tailwind.css --minify`. Font Awesome is 6.4.0, the version the page took from cdnjs; Inter 300-700 comes from
  `@fontsource/inter` 5.1.1 (OFL, its licence beside it) in place of Google Fonts. No page or script fetches anything from outside.
- **Alt text** on WAP Installation's ten draggable tool and connector pictures (its answers are checked by picture, not by alt).

Known, not changed: the drag and drop sims depend on the phone's browser supporting touch drag.

## Checks: `verify/` (need Playwright and Chromium; not needed to run the site)

`verify/all.sh` runs them all over `verify/pages.txt` and the dashboard and exits non-zero on any failure. The same tools as CySA+
and Security+ Sims (see CySA-Sims' CLAUDE.md for how each works and was calibrated), plus:
- `aaa-detail.mjs` (13 December 2026): skips text off the page and text covered by an opaque layer or a dimming backdrop (measures the
  uncovered part of a partly covered line), counts a layer as a modal only for its part on screen (a closed side panel parked off
  screen took 90% of a phone and blanked the measurement), measures only a `<dialog>` opened with `showModal()` (PC Builder's
  results dimmed its Submit to 4.69:1 under a half-black backdrop), and counts a line below the window as under a window-wide dimming
  backdrop too, unless it sits in a layer stacked above it (RAID Troubleshooting's 40% overlay behind a drive's log: on a phone the
  spares below the window were measured through it). Calibrated with planted faint text in each case: caught.
- `covers.mjs` (13 December 2026) also finds anything under the page's own layers pinned at the top (a sticky header, a fixed button)
  as the page opens: a line, canvas, picture or control overlapping one by 3px or more, tested at the middle of the overlap. Calibrated
  on the planner's header (8 findings before the fix, 0 after); every CySA+ and Security+ Sims page passes it.
- `overlap.mjs` (13 December 2026, from the Core 2 Sims pass): no words hidden by the page's own layout as it opens, desk and phone,
  the whole page a window at a time: a line drawn over by another part of the page in the normal flow, or running past the edge of a
  box that hides its overflow and doesn't scroll (scrolled-out lines and ellipses don't count; it hit-tests what is painted, so an
  overlay label that lets clicks through is not "hidden"). Calibrated on Core 2's live Email Analysis and Malware pages and two plants
  (see Core-2-Sims' CLAUDE.md). Every page here passes it.
- `toggles.mjs`: PC Builder's and PC Diagnostic's side panels open from a real click on their buttons, desk and phone, Easier reading
  off and on, and the button sits clear of Easier reading. Calibrated: the old Easier reading script (8 failures) and the 250px
  Scenario button (2).
- `twcheck.mjs` on the Wi-Fi planner: every class has a rule, no page errors, no failed loads, nothing fetched from outside the site.
  Calibrated: Tailwind pointed back at a CDN fails all three.

## README corrected (22 December 2026)

The owner: "Do the small fixes". The README marked four live sims "not yet uploaded" (MFD Printer, Mobile Device, Workstation
Build, Workstation Hardware): the markers are gone. It also left out the Wi-Fi Coverage Planner (added, in the tile's words), said
every sim was one self-contained file with touch drag and drop on any phone (now: nothing loads from outside the repo; the drag and
drop sims need a phone browser that supports touch dragging), and its structure list now names `sim-common.js`,
`cwp-easier-reading.js`, `vendor/`, `tools/` and `verify/`. Checked: every file the table names exists, and every sim the dashboard
links is in the table.

## The checkers brought up to date (22 December 2026)

The owner: "Do the small fixes". `verify/aaa-detail.mjs`, `footcheck.mjs` and `overlap.mjs` are now the program's latest copies (the
ones the accreditation's last nine sites were gated with, 20 December 2026), the same in all five sim repos. What they add here:
- `aaa-detail.mjs` puts every scroll box back at its start before measuring (a full-page capture does that, so text in a scrolled
  box was measured against another picture's ground), scrolls with `behavior: 'instant'`, measures a layer pinned in the lower half
  of the window (a toast, a floating bar) in a capture of the window, where the student sees it, and trims a line covered along its
  top or bottom edge to the rows left showing.
- `footcheck.mjs` scrolls to the footer instantly, takes `--before=SELECTOR` and `--any-width`, and serves `.htm` pages.
- `overlap.mjs` skips screen-reader-only text (a 1px box clipped to nothing) and tests only the part of a line its scrolling boxes show.
Calibrated here: a page with a faint line planted in a scrolled box and a faint toast pinned low is caught; the full `verify/all.sh`
passes on a clean export.

**A line's corner under a floating window (23 December 2026).** `aaa-detail.mjs` probed a line for a covering layer only at its middle
and its two ends, so a floating window whose corner sat over a line's corner went unseen, and the window's edge was measured as the
line's ground (Core 2 Sims' Port Forwarding: "Select Encryption Type:" measured black on the results window's blue edge, 2.43:1, in
the runs where the shuffled answers made the window end over the label; a student sees the label's uncovered part, black on white).
It now finds every opaque layer over any part of a line, along its top, middle and bottom rows, and leaves those pixels out of the
sample. Calibrated: a dark line under a window's corner passes (the old checker raised the same false alarm) and a faint line there is
still caught; the faint line in a scrolled box and the faint toast are still caught.
