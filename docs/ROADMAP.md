# Product roadmap

See [vision/history](PROJECT_HISTORY.md) and [verified checkpoint](PROJECT_STATE.md). Recheck current issues, PRs and code before acting.

## Completed baseline

Classic tier separation (issue #1/PR #2), 10-second final GIF hold (PR #4), calendar-driven GIF reliability (PR #5), Atlas/Storybook local alternatives, fit/scroll, selected-style downloads and comparison tooling (PR #6). Do not repeat completed fixes absent regression.

## P1: acceptance and hardening

- [Issue #3](https://github.com/AdityaSreevatsaK/Developer-World/issues/3): choose production art direction after full/half/mobile and non-colour review. Atlas was preferred, but promotion requires owner decision. Align renderer/UI/CLI/publisher/refresh and tests if approved, regenerate real assets via trusted workflow, retain alternatives.
- Improve static mobile/profile readability beyond interactive zoom; verify actual GitHub proxy SVG/GIF/still rendering, keyboard and screen-reader behaviour. Preserve 371-slot annual geometry.
- Verify default-ref guard and job-scoped permissions introduced by housekeeping, identity, concurrency and recovery; keep scoped generated writes. Maintain [Actions housekeeping](ACTIONS_HOUSEKEEPING.md).
- Validate second public account/fork end to end, partial coverage, auth/branch policy and failure guidance.

## P2: contributor and release readiness

- Refresh stale labelled synthetic previews where needed; improve onboarding and document platform limits.
- Consider CLI art selection, automated village/candidate GIF variants and reusable Action only with product approval.
- Complete [release checklist](RELEASE_CHECKLIST.md), security/licence review and reproducibility. Decide separately on stable tag, Marketplace/npm distribution and profile installation.

## Out of scope

Paid APIs, hosted login/database, fabricated activity or productivity scores, treating REST as annual history, private repo names, unrelated concepts and automatic profile changes.
