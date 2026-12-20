# GitHub Actions housekeeping and cost control

## Scope and policy

Use standard hosted runners for this public repository; no purchases, paid runner/storage expansion or new secrets. Check current usage and billing limits in the owner settings before adding capacity. Do not assume a repository-level inventory proves account-wide billing. Keep workflow names and mandatory checks intact. Keep real published previews in Git; CI artefacts are disposable evidence, not deployment backups.

| Output | Retention / trigger |
| --- | --- |
| Successful routine PR/manual preview PNG/GIF | 1 day; no duplicate SVG/HTML uploads |
| Full visual review PNG sheets | 1 day; relevant visual/code/test PR or explicit manual CI; reproducible offline |
| Successful master CI | No artefact upload; test assertions and logs retained by platform |
| Failure diagnostics (Ubuntu, when present) | 7 days; screenshots, synthetic DOM and preview log |
| Real publication | Seven versioned public files in Git; no Actions artefact upload |
| Dependency cache | Disabled explicitly; no runtime dependencies |
| Repository-level logs/retention | Verify settings separately; do not claim changed by YAML |

CI keeps both matrix jobs, SVG/provenance checks, two browser screenshots and all six browser GIF cases. Full comparison screenshots are intentionally skipped on docs-only PRs and master pushes; run manual CI or local design-review for a fresh set. PR concurrency cancels stale attempts; master verification is not cancelled. Refresh remains daily/manual/source-triggered, serial, validated and default-ref-only. Job timeouts bound abandoned work. Optional upload failures do not fail otherwise successful CI; inspect step outcomes and regenerate missing review evidence locally or via manual CI when capacity permits. Required assertions remain fatal. A quota failure is not a successful upload. No destructive cleanup workflow or elevated cleanup token.

## 20 December 2026 audit (before changes)

- Two current active workflows: ci.yml (422417892) and refresh.yml (422417896); all 54 listed runs belonged to them. Retain both and historical run logs, particularly November failures 45011434328, 45163031037 and 45397985719 and recovery 45606624757. No obsolete workflow confirmed.
- Six nonexpired preview bundles, 24,903,188 bytes total (about 24.90 MB), all scheduled to expire 27 December. Keep refined candidate visual evidence (artefact 17356042270) and latest source master comparison (17356963680) until normal expiry. Four superseded bundles identified for safe removal: 17358071937, 17357604911 (docs-only heads), 17356091284 (first design candidate), 17355403044 (pre-redesign preview). Potential reclamation 15,339,761 bytes (~15.34 MB); no deletion verified because connector does not expose artefact DELETE. Recheck existence and active review/rollback needs before deleting. No run deletion justified.
- Cache listing/usage and repository-level retention endpoint were unavailable; no explicit cache action in source. Actual cache bytes and settings unknown. Branch protection details unavailable (403); no changes to protections or required check names.
- Repository settings should be reviewed by an authorised maintainer: use a 7-day default artefact/log retention where permitted, with explicit 1-day routine uploads and longer exceptions only for justified evidence. Existing artefact expiration dates are unchanged by workflow edits.

## Maintenance procedure

At material workflow changes and handover, list all workflows, paginated runs, artefacts and caches; verify state, size, expiration, producer SHA, active PR, dependencies, release/rollback and incident evidence. Keep exact IDs and before/after byte counts. Delete only confirmed unnecessary objects via authorised GitHub UI/API, re-list to verify, and report inaccessible inventory or deletion separately. Expired entries are not proof of storage reclaimed. Avoid deleting runs merely to remove artefacts; doing so removes logs and check evidence. For a known obsolete artefact, an authorised local GitHub CLI session can use `gh api --method DELETE repos/OWNER/REPO/actions/artifacts/ARTIFACT_ID` after rechecking metadata; never commit a PAT or broad cleanup job.

Update this policy when workflow triggers, retention or storage dependencies change; report actual CI and refresh outcomes and synchronise material state in the private coordination register. Routine bot refreshes do not require manual documentation churn.
