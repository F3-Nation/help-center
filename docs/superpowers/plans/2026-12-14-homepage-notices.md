# Homepage notices implementation plan

Goal: compact, repo-managed temporary notices linking to lasting guidance.

Design: records have an ID, severity, subject, headline, summary, article path, owner, last-review date, status and explicit UTC start/expiry instants. Active notices are shown only within [start, expiry). Expiry removes promotion, not the article or its resolution status. Browser time controls visibility on load, at boundaries and when returning to the tab; no scheduler or backend. Without JavaScript notices remain hidden rather than stale. Future notices must survive the static build so they can activate without redeployment. A wrong device clock can affect visibility.

- [x] Add failing validation/lifecycle tests, then a shared validation and visibility helper.
- [x] Replace the prototype with a reusable compact component and initial seven-day notice, using client-side expiry and accessible severity labels.
- [x] Finish migration guidance from source and supplied announcement; add maintenance instructions and source mapping.
- [x] Run unit, build, link and browser checks including mobile and expiry; obtain independent review and address verified findings.
- [ ] Commit and open a draft PR with evidence and limitations; do not merge or deploy.

Constraints: source repository read-only; no private Slack screenshots/links, credentials or user data published. No deployment date inferred. Review date is not an automated expiry or accuracy certification. Existing search/reader navigation remains intact.
