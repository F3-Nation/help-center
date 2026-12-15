# Article apps implementation plan

**Goal:** Classify existing guidance by app and help readers find applicable instructions.

**Architecture:** A controlled app-ID registry supplies schema validation and friendly display names. An article can list several apps; badges share one component across the reader and standalone pages. The homepage app filter intersects existing role filtering and search.

**Tech stack:** Astro content collections, Starlight and Playwright.

## Agreed design and constraints

Use slackbot, me, map, admin, auth, region-pages, homepage and api identifiers. Display Slackbot, F3 Me, Map, Admin portal, Sign-in, Region pages, F3 Nation website and API. F3 Me is not the future standalone app. Preserve URLs, audience/topic metadata, article instructions and accuracy-review baselines. Permit explicit empty lists for general guidance or tools outside this taxonomy. Do not infer applicability from incidental links or backend dependencies.

## Tasks

- [x] Add failing browser coverage for app filtering, reset and multi-app badges on desktop and phone.
- [x] Add the registry, validated article apps metadata, shared badges and standalone content integration.
- [x] Classify current articles by their actual content; document IDs, examples and selection rules in the contributor guide. Maintain provisional source-map coverage without advancing accuracy evidence.
- [x] Run build, link checks and full browser tests. Inspect rendered desktop/phone output and review the exact diff.

## Review focus

Search must not escape the chosen app; clear-all must reset it. Multiple labels must render consistently in both article views. Empty metadata must not imply all apps. Only populated apps appear in the filter. Classification is not a factual re-review or evidence of deployment.

## Verification

Build and internal-link checks passed; all 22 Playwright checks passed. New tests first failed against the unmodified site. Desktop and phone screenshots inspected. Independent read-only review found no substantive defects. Existing source mappings already cover the classified articles; their substantive accuracy baselines remain unchanged. No live application procedures were performed.

Final layout: cards remain badge-free. Colored small-cap app pills and permission requirements share one row below the compact title separator. Search excerpts replace descriptions while searching.
