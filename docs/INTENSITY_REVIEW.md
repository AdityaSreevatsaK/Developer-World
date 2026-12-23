# Visual review: contribution intensity redesign

**Historical review:** PR #2 merged 18 November 2026; issue #1 closed. This records the original Classic tier redesign, not current operational state. Issue [#1](https://github.com/AdityaSreevatsaK/Developer-World/issues/1).

**Purpose:** Low-numbered contribution days must not resemble high-numbered days when a GitHub profile embeds a 1120×350 miniature-world visualisation at roughly half its native width.

## Actual account, before and after

The two sides represent the **same saved, genuine GitHub account snapshot**. The source is `real-activity.json`, with **1,771 GitHub-visible contributions across 99 active dates** collected on 18 November 2026. These previews have not been padded with synthetic contributions.

### The Isles of Code, dark

| Before (pinned master baseline) | Proposed redesign (this PR) |
| --- | --- |
| ![Original real-account archipelago, weak differences between levels](https://raw.githubusercontent.com/AdityaSreevatsaK/Developer-World/b411c3ee63e76f99e3385177e76448c5f7a3f385/previews/real-archipelago-dark.svg) | ![New real-account archipelago with tiny sandbars and large gold-framed citadels](https://raw.githubusercontent.com/AdityaSreevatsaK/Developer-World/29199504c89522a1619a5775ad97f1343bab57af/previews/real-archipelago-dark.svg) |

### The Little Buildtown, light

| Before (master) | Proposed redesign (this PR) |
| --- | --- |
| ![Original real-account village, weak differences between levels](https://raw.githubusercontent.com/AdityaSreevatsaK/Developer-World/b411c3ee63e76f99e3385177e76448c5f7a3f385/previews/real-village-light.svg) | ![New real-account village with clearly differentiated sprouts, cottages, workshops and civic halls](https://raw.githubusercontent.com/AdityaSreevatsaK/Developer-World/29199504c89522a1619a5775ad97f1343bab57af/previews/real-village-light.svg) |

### Other variations

- [New dark village](https://raw.githubusercontent.com/AdityaSreevatsaK/Developer-World/29199504c89522a1619a5775ad97f1343bab57af/previews/real-village-dark.svg)
- [New light archipelago](https://raw.githubusercontent.com/AdityaSreevatsaK/Developer-World/29199504c89522a1619a5775ad97f1343bab57af/previews/real-archipelago-light.svg)
- [New motion-free archipelago](https://raw.githubusercontent.com/AdityaSreevatsaK/Developer-World/29199504c89522a1619a5775ad97f1343bab57af/previews/real-archipelago-still.svg)

**Review these at half-width as well as full-width.** The world still uses all **371** 53×7 calendar slots, including unknown and future dates. Source-backed contribution counts and dates have not changed.

## Explicit art progression

| Verified GitHub level | Archipelago silhouette | Village silhouette | Main visual distinction |
| --- | --- | --- | --- |
| NONE | Quiet water | Empty lot | No buildings or invented activity |
| FIRST_QUARTILE | Small sandbar in shallow water | Single sprout on a tinted plot | Small marker, lighter tint of the Q2 plot, thinnest active outline |
| SECOND_QUARTILE | Vegetated half-tile island | Small single-room cottage | Larger land or roof and wall |
| THIRD_QUARTILE | Developed island with workshop | Taller workshop, chimney and windows | Noticeably taller and denser structure |
| FOURTH_QUARTILE | Full-tile gold-framed citadel, tower and beacon | Full-width gold-framed civic hall and tall tower | Strong outline, larger footprint, maximum height and detail |

GitHub determines the quartile **independently of any fixed local numeric thresholds**. Each day retains its **exact GraphQL `contributionCount`** and `contributionLevel`. More exact contributions in a fixed quartile may add 1–3 small accents, but never promote the day to a higher quartile or imply another GitHub event happened.

## Tests and limits

- Five new deterministic Node tests cover each silhouette and both world variants, real-versus-synthetic labelling, unknown and future cells, exact counts, within-tier accents and chronological animation.
- CI runs all tests, exports and browser GIF smoke on Windows/Ubuntu using **synthetic** test data, without GitHub tokens.
- At the time of review, the five real-account SVGs were regenerated on the feature branch before merge; GIF regeneration was delegated to trusted refresh. Images above are pinned to historical commits. Current outputs and later changes are described in [PROJECT_STATE](PROJECT_STATE.md).
- GitHub README image-proxy accessibility and smaller mobile widths still deserve manual review. A visual improvement in GitHub's source viewer does not guarantee all image consumers render CSS-based SVG motion.

## Acceptance checklist

- [x] Real counts and GitHub's official quartiles retained
- [x] Empty/unknown dates never turn into invented structures
- [x] Distinct silhouettes and non-colour cues at every stage
- [x] Both worlds and both themes regenerate deterministically
- [x] Account SVG preview assets refreshed on the feature branch
- [ ] Owner reviews visual results at GitHub profile scale
- [x] PR merged; subsequent trusted refresh regenerated the actual animated GIF
- [ ] Final hosted README/GIF rendering and mobile review

Issue #1 is closed; continued visual exploration is tracked in issue #3.
