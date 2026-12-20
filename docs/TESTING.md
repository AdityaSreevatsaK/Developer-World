# Tests, verification and visual quality gates

## Test policy

**No external calls, tokens or paid services** in normal tests. Ordinary CI uses synthetic fixtures, controlled mocks and the checked-in public reference snapshot; no live collection. A separate trusted refresh job tests real GraphQL collection and generated account outputs.

### On every change

~~~sh
npm test
npm run export
node tests/verify-exports.cjs
~~~

Requires Node.js 22+. Standard library only. The npm test command covers snapshot validation, 53×7 date placement, event semantics, real-calendar fidelity, source provenance, deterministic art, SVG escaping, GIF89a encoding, CLI export and loopback HTTP restrictions.

### Chromium browser smoke

On an Ubuntu system with headless Chrome/Chromium installed:

~~~sh
node tests/browser-gif-smoke.cjs
~~~

This opens the **synthetic showcase** in an isolated temporary Chrome profile, checks 371 date cells, verifies the expected activity, clicks the real GIF export button, inspects the GIF89a header/size/frame count and saves a test GIF under \`exports/\`. No GitHub token.

Additional offline Chromium cases (no credentials, no generated real outputs):

~~~sh
DW_SAMPLE=calendar-sparse node tests/browser-gif-smoke.cjs
DW_SAMPLE=calendar-empty node tests/browser-gif-smoke.cjs
DW_SAMPLE=calendar-reference node tests/browser-gif-smoke.cjs
~~~

The first two use isolated temporary mock calendars with zero REST annotations; the last reads the committed public snapshot without publishing changes. Chromium automation runs on Ubuntu; Windows runs Node/CLI/HTTP and SVG checks. All verify 16 encoded frames, chronological reveal, 371 slots, exact final contribution totals and the 10-second final hold. Unit tests cover 0, 5, 14, 15 and 300 REST events with zero, single, sparse and dense official contribution calendars. Event-only exports preserve their adaptive 8–16 frame count. An official calendar with no known dates fails visibly rather than inventing zeros.

For an authenticated, freshly collected snapshot:

~~~sh
DW_SAMPLE=real node tests/browser-gif-smoke.cjs
~~~

Use this only in a trusted local/refresh context. The test expects a valid real snapshot in \`real-activity.json\`.

### GitHub Actions

\`ci.yml\` tests on Windows and Ubuntu with Node 22, exports eight sample SVGs and verifies content/provenance. Ubuntu additionally captures actual browser screenshots and runs all existing GIF browser cases. Successful PR/manual runs upload selected PNG/GIF evidence for one day; successful master push checks do not upload reproducible previews. Failure diagnostics are retained seven days. See [Actions housekeeping](ACTIONS_HOUSEKEEPING.md).

\`refresh.yml\` validates the real source and reruns the real-browser GIF smoke on the protected default branch, then commits only generated public data/images.

## Fixtures

- \`fixtures/demo-activity.json\`: five invented repositories, 10 synthetic events, 20 synthetic event units.
- \`showcase-activity.json\`: deterministic denser art fixture for calendar readability, explicitly synthetic.
- \`real-activity.json\`: a generated public maintainer snapshot. Never use it as evidence that an arbitrary contributor's account behaves identically.

When adding tests, create clearly labelled synthetic fixture data or mock fetch responses. A real network call in \`npm test\` is a regression. Do not assert fixed totals from the maintainer's live account; those will naturally change.

## Required scenarios

- Empty repo and zero contribution days; one repository; more than five repositories and overflow.
- Multiple counts on one date; duplicate event IDs; inconsistent calendar sum; impossible Gregorian dates.
- Real GitHub \`NONE\` and FIRST/SECOND/THIRD/FOURTH_QUARTILE levels.
- Current-week future cells; 365-day API coverage inside a 371-slot visual grid; known/unknown dates.
- UTC and fractional-second ordering; events after \`generated_at\`.
- Dirty SVG names, invalid URLs, hostile JSON fields, invalid progress/reveal date.
- Both worlds, both themes, static/reduced-motion fallbacks, responsive sizing.
- Chrome-generated 16-frame GIF with valid header and frame count, independent LZW codec test.
- CLI and server never read \`.git/\`, \`.env\` or arbitrary paths; browser never sends GitHub credentials.

## Experimental visual review (issue #3)

`node tests/design-review.cjs` produces comparison sheets from the committed real and dense synthetic snapshots in both themes and worlds, at 1120, 560 and 360 px. With `CHROME_BIN` set, it also captures PNGs. Full 24-sheet Chromium capture runs on relevant visual/code/test PRs and manual CI dispatch. Local generation includes 24 SVGs and 24 HTML pages; CI uploads PNG comparison sheets only (one day), not duplicate SVG/HTML. Master pushes and docs-only PRs retain core tests, two screenshots and all browser GIF checks but skip full comparison generation. Candidate GIFs are exercised in Chromium without writing real outputs. To reproduce, use DW_ART=atlas DW_SAMPLE=calendar-reference or DW_ART=storybook DW_LAYOUT=village DW_SAMPLE=calendar-reference with node tests/browser-gif-smoke.cjs in a POSIX shell. On PowerShell set the equivalent $env: variables and clear them after the run. DW_SAMPLE=real is reserved for Classic archipelago publication. Classic remains the approved default. The second visual pass restores tier contrast and gives each experimental world a five-glyph legend matching its actual artwork. Inspect low versus high tiers at half-width and mobile scale; screenshots are not proof of readable text at 360 px.

## Manual visual acceptance

At minimum inspect **two layouts × two themes × full-size and 50% README width**, plus one mobile-width screenshot. Low and high activity levels must be distinguishable *without relying solely on colour*. Audit contrast on dark/light backgrounds. Day labels must not be clipped; the latest day and long repository names must remain interpretable. Verify animated GIF and still SVG on GitHub's proxied rendering, not solely direct/raw SVG previews.

## CI failure policy

Treat a failing job as real until diagnosed. Preserve the generated artefacts and log excerpts where possible, fix the cause, and rerun. Do not silence a failing assertion or replace real data with synthetic data to make a workflow green. Declare browser or platform skips explicitly; do not report unrun tests as passed.

## Release checklist

- All tests green on both target OSs.
- Real-account collection succeeds without leaked secrets.
- GIF and SVG viewed through GitHub's rendered README, including still fallback.
- User documentation, AGENTS instructions and provenance still accurate.
- MIT licence and third-party code review complete.
- No user credentials, .env files, private repo names or unapproved tracking.
- Count-contrast bug fixed and reviewed at narrow profile scale.
