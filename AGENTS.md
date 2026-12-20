# Developer World: agent operating instructions

Scope: this canonical repository, including workflows, tests, public assets and docs. Read this file before substantial investigation, review or implementation. Historical notes never override verified current facts or explicit user constraints.

## Mission and boundaries

Build an original, reusable, open-source miniature world from a GitHub account's visible contribution calendar. Keep the 53-week × 7-day chart recognisable, deterministic, date-addressable and suitable for README embedding. Maintain overhead Archipelago and side-elevation Village, light/dark themes, accessible date metadata, still SVG and animated GIF. No mandatory npm runtime dependencies, paid services, hosted authentication, database, invented achievements or productivity scoring.

This standalone repository supersedes the Developer World prototype in GitHub Activity Studio. Do not edit other concepts, the maintainer's profile README, packages, releases or remote configuration without separate authorisation. Never assume the maintainer's account is a universal input.

## Mandatory dynamic project-state preflight

Before every substantial task, including resumed work, establish actual state **at the time of work**. Never blindly trust old documentation, summaries, issue checkboxes, previous agent output or green badges.

1. Identify repository, owner, default branch, active ref and exact HEAD. Locally inspect `git status --short --branch`, `git branch -vv`, `git log -8 --oneline`, staged/unstaged diffs and upstream divergence. Fetch refs if permitted without overwriting user changes. For connector-only work inspect remote refs, tree and compare results; explicitly acknowledge local worktree status is unavailable.
2. Inspect relevant issues, open/recently merged PRs, recent changes and Actions runs on the **exact relevant SHA**, distinguishing source commits from bot-generated snapshot commits. Verify branch, event, conclusion, jobs, logs and artefacts where relevant. Old successful CI or favourable scheduled input is not evidence that a new change works.
3. Read [project state](docs/PROJECT_STATE.md), [architecture](docs/ARCHITECTURE.md), [data contract](docs/DATA_CONTRACT.md), [testing](docs/TESTING.md), [roadmap](docs/ROADMAP.md), [automation](docs/AUTOMATION.md) and [security](SECURITY.md) as relevant. Inspect actual entrypoints, package scripts, implementation/call sites, tests, fixtures, workflow triggers and permissions. Check flags/defaults in code. Use [history](docs/PROJECT_HISTORY.md) for rationale, not present-state claims.
4. Classify relevant features as **implemented and verified**, **implemented but unverified**, **partial/experimental**, **planned**, **deprecated/superseded** or **unknown**. Distinguish implementation, integration, test, merge, publication and owner acceptance. Resolve contradictory docs against actual implementation and live evidence; record exact paths/refs/run IDs and limitations. Do not infer missing capabilities from a plan.
5. Preserve user changes, avoid destructive resets, force pushes, repeated successful work or duplicate PRs. Work from a known current ref on a focused branch/PR; respect branch protections. If access is missing, perform safe available checks and report what could not be verified. Scale preflight to task scope; routine edits do not require a full audit.

## Non-negotiable data and security rules

- GraphQL contributionCalendar is authoritative for official daily counts and GitHub quartiles. Bounded recent public REST events are optional repository/type decorations, never an additional contribution total or complete history.
- Preserve UTC chronology, event IDs/kinds, exact counts, official levels and provenance. Unknown/future dates are not proved zeros. Empty REST does not invalidate a calendar; a calendar with no dates is not a verified all-zero calendar.
- Demo must be explicitly synthetic. Mock GraphQL-shaped data remains in tests/temporary directories; never publish as genuine. Local schema/source validation is not independent authentication of arbitrary uploads. Collect real data through trusted paths.
- Validate inputs, escape SVG/XML and validate URLs; maintain loopback-only server and CSP. Never transmit/store tokens in browser or commit secrets, private repo names, unreviewed data or sensitive logs. No external artwork/services without review. See [SECURITY.md](SECURITY.md).
- PR CI is read-only, with no collection credentials or live collection. Refresh stages only seven documented generated files, with account validation. Dispatch only on trusted default ref; inspect actual workflow guards rather than assuming them. Source merges may automatically trigger public refresh; verify approval and trigger paths before merging.

## Code map and rendering requirements

| Area | Entry points |
| --- | --- |
| Pure validation, calendar, SVG | renderer.js |
| Authentic collection and real SVGs | collect-github.cjs, publish-real.cjs |
| Offline CLI and synthetic fixtures | export.cjs, generate-showcase.cjs, fixtures/, showcase-activity.json |
| Local UI, GIF plan/codec and HTTP | index.html, gif.js, server.cjs |
| Regression and visual review | tests/, especially intensity.test.cjs, browser-gif-smoke.cjs, design-review.cjs |
| Automation | .github/workflows/ci.yml, .github/workflows/refresh.yml |

Preserve all 371 slots, exact day metadata, original deterministic art, date-hash decoration, authentic event markers and up to five repository landmarks. Official quartiles govern stages; count can add within-tier detail. Event-only thresholds are 1/3/6/10. Keep all existing styles and palettes unless approved otherwise; verify current defaults. Compare alternatives before promoting experimental defaults. Preserve reduced motion and accessibility.

Official-calendar GIFs have 16 chronological frames independent of REST coverage; event-only exports retain adaptive 8–16 frames. Preserve 450 ms intermediate and 10-second final hold, consistent source across asynchronous export and codec validity. Never weaken smoke assertions to mask coverage bugs.

## Verification and delivery

Node 22+, CommonJS/vanilla HTML, no new dependencies without security/licence justification. Update relevant tests with changes. From repo root:

~~~sh
npm test
npm run export
node tests/verify-exports.cjs
node tests/browser-gif-smoke.cjs
~~~

Use [TESTING.md](docs/TESTING.md) for offline calendar variants, experimental GIFs and review sheets. Visual changes require same-input real/public and labelled synthetic comparisons, both layouts/palettes, full/half/mobile widths, sparse/empty/dense inputs, deterministic still/animation and size checks. No live API calls in ordinary CI. Authenticated collection/publication is separate. Documentation-only changes require path/link/command validation and focused diff.

Check exact PR head and post-merge CI/refresh when applicable. Diagnose failed tests, do not suppress them. Report actual tests, skipped checks and limitations; do not claim background work or assume screenshots prove GitHub proxy/cross-device behaviour.

## Keep documentation live

Update relevant docs in the same PR when behaviour, flags, contracts, defaults, permissions, verification or roadmap changes. Keep durable rules here, onboarding in README/USER_GUIDE, technical details in ARCHITECTURE/DATA_CONTRACT, procedures in AUTOMATION/TESTING, dated evidence in PROJECT_STATE, rationale in PROJECT_HISTORY, priorities in ROADMAP and navigation in AGENT_HANDOVER. Avoid duplicate status reports; mark obsolete instructions superseded and pin historical images to commits.

Handover must identify inspected date/ref, changed files/PR, implemented versus pending work, verification evidence, decisions, blockers and concrete next action. Refresh PROJECT_STATE after material source/operational transitions, not every data-only bot commit. Never assert release, deployment, profile installation or visual acceptance without evidence. Recheck live state next session.

## Standing coordination responsibility

After material changes (architecture, dependencies, feature completion, merges, release or refresh outcomes, incidents, risks, owner decisions and priorities), synchronise the owner-designated private engineering coordination register as part of handover. Re-read its current operating rules and relevant project record; compare exact source refs, PRs, tests and observed deployment/refresh evidence; amend only this project's applicable records on a scoped branch/PR. Clearly distinguish pending branch work from merged implementation and verified publication. Record UTC verification time, remaining blockers, next action and compatibility impact. Routine generated-data-only refreshes need no manual update unless operational state changes. Never copy private coordination content, sensitive links, credentials, personal data or private evidence into public repository content, logs or artefacts. Do not add cross-repository credentials or automation, change unrelated projects or bypass review/permissions. If access or required checks are unavailable, report the unsynchronised record and reason; do not claim synchronisation completed. This is a task-completion responsibility for agents, not a background service.

## Standing Actions housekeeping and zero-cost operation

At each material workflow change or handover, inspect current workflows, run/artefact/cache inventories and retention where available. Preserve required check names, both supported OS tests, source/provenance checks, recent meaningful visual evidence, unresolved failures and rollback/audit records. Prefer no upload when outputs are reproducible or committed; routine CI artefacts expire after 1 day, necessary diagnostics/deployment artefacts after 7 days, longer only with documented justification. Do not enable unnecessary caching (no runtime npm dependencies), paid runners/storage or new cleanup credentials. Cancel superseded PR CI only, preserve trusted refresh serialisation and default-ref restriction. Delete only specifically verified obsolete artefacts/caches/runs through authorised operations; never delete current checks, audit evidence or release/recovery assets. Record before/after counts and measured reclaimed bytes, distinguish expired/eligible from actually deleted, and report unavailable inventory/settings/delete access. Review and synchronise material changes with the private coordination register. See [Actions housekeeping](docs/ACTIONS_HOUSEKEEPING.md).
