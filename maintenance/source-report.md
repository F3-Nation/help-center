# KB source-change report

This manual-only Actions workflow reads source history and produces candidate impacts, not an accuracy audit. It does not edit articles, mappings, application code, issues, or PRs. It never writes to the application repository. No personal computer, AI subscription, or personal source credential is required; the source repositories must remain publicly readable. GitHub-hosted execution and storage are subject to the organization's Actions allowance.

## Prerequisites and publication

The source-tracking standards and populated baseline mapping must be merged first. The authoritative v1 mapping contract is in [the contributor guide](../src/content/docs/contributing.md#maintain-source-to-article-tracking). The initial empty mapping fails safely rather than claiming coverage.

The workflow runs only by manual dispatch on the help-center default `main` branch. It rejects a superseded main run at startup. There is no cron schedule. Adding a schedule is a separate reviewed change; dispatching this job after setup authorizes its documented help-center state writes. A later main commit does not alter the revisions pinned in an already running report.

The scan job has contents-read permissions. The separate persistence job has contents-write permissions only in help-center, with checkout credentials disabled. It writes only the fixed `kb-report-state` ref using a non-force update. The token is not passed to the public application-source fetch. Source code is fetched as bare Git data, never checked out, installed, or executed. A public repository becoming inaccessible fails the scan; do not add personal credentials to work around it.

## Explicit initial state setup

A maintainer must approve and create the `kb-report-state` branch separately before first dispatch. This implementation does not create it, change branch settings, or bypass protection. Its root must contain `state.json`:

```json
{
  "schemaVersion": 1,
  "repositories": {
    "F3-Nation/f3-nation": { "revision": "REPLACE_WITH_REVIEWED_FULL_SOURCE_COMMIT_SHA" },
    "F3-Nation/help-center": { "revision": "REPLACE_WITH_REVIEWED_FULL_KB_COMMIT_SHA" }
  },
  "candidates": []
}
```

These are scan start revisions, not accuracy-reviewed revisions. Choose them deliberately: changes before them will not be scanned. A baseline date or current tip must not imply existing articles are accurate. Every repository used by the mapping needs a checkpoint; only the two repositories above are supported. Missing, invalid, or non-ancestor revisions fail closed. Seed unresolved known findings as valid candidates if they must carry into the initial report; do not silently discard them during bootstrap.

The branch stores `state.json`, latest `report.json`, and `report.md` together. Git history retains earlier reports beyond artifact retention. Do not delete/reset the state branch to recover from a failed scan. Protect it from force pushes where the team chooses to configure branch rules; ensure the workflow's normal non-force writes are allowed. This PR does not configure those rules.

## Reports and state semantics

Each scan pins the KB commit, source main tips, mapping hash and observation time. It visits every intervening source commit, including merged history, so a changed-and-reverted file is not hidden by an empty endpoint diff. Rename matches check both names. Paths not matched to an article remain UNKNOWN. Missing articles, provisional/external-only entries, and mapping changes are explicit coverage gaps. Shared libraries and external services can affect behavior without a useful path mapping; paths are candidate signals, not proof of exhaustive coverage. No release or live deployment is verified.

Unresolved candidates accumulate without automatic resolution or deletion. Repeated scans deduplicate the same repository/commit/change identity. Maintainers review the affected article and source before manually triaging retained candidates through a separate reviewed state update. Do not change article accuracy fields as part of routine scanning. Mapping changes produce a baseline/re-mapping gap retained in state.mappingAssessments across later scans; the scanner does not retrospectively audit earlier commits against new patterns. Each record pins the mapping hash, KB revision, and observation time. Only a separate reviewed maintainer state update removes an assessed record; ordinary scans never clear it. Removing a record does not mark article accuracy reviewed.

After the complete report is generated, it is shown in the Actions summary and uploaded as an artifact. Only after artifact upload succeeds does persistence store report and checkpoint in a single Git tree/commit/ref update. Failed scans or storage errors leave the prior reachable checkpoint intact. A competing state update makes the non-force ref update fail; rerun the complete scan, never force-push or reuse an old packet. Unreachable Git objects after a failed write do not constitute an advanced checkpoint.

GitHub concurrency serializes runs, but pending runs may be replaced by newer pending runs. Revision-based scanning catches the interval on the next successful run; do not use elapsed time or successful artifact creation as the checkpoint. If the ref API times out after an update, inspect the branch before retrying; the update may have succeeded. A lost artifact is not lost durable state, but reports cannot survive deletion of the state branch and its Git history.

## Local verification

Use the documented Node version; no npm dependency is needed for the reporting scripts themselves.

```sh
node --test scripts/source-report.test.mjs scripts/validate-source-map.test.mjs scripts/run-source-report.test.mjs
node scripts/validate-source-map.mjs maintenance/source-map.json .
node scripts/run-source-report.mjs /absolute/path/to/private-state.json FULL_STATE_BRANCH_COMMIT /absolute/path/to/report-output
```

The mapping and article inventory are read from committed KB HEAD, not unstaged edits. Local scanning fetches public repositories read-only and writes reports only to the output directory. Do not run the persistence CLI locally merely to test a report. The workflow's live GitHub state setup, token permissions and persistence require separate authorized testing after merge; mocked/local tests are not proof of hosted operation.
