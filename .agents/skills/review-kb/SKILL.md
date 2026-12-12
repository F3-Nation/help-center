---
name: review-kb
description: Review F3 help-center article changes and proposed corrections for factual accuracy, source-code agreement, editorial consistency, privacy, and rendered presentation. Use for KB content reviews, not unrelated application code reviews.
---

# Review the knowledge base

Read the repository instructions and [shared contributor guide](../../../src/content/docs/contributing.md) first. Its editorial standards and reviewer checklist are authoritative; do not maintain a competing style guide.

## Establish scope and evidence

Identify the changed articles, media, relevant handbook coverage, and the exact KB revision or working-tree scope being reviewed. Read the diff and surrounding content. Review proposed reviewer corrections by the same standard as contributor additions.

For each changed behavioral claim:
- Identify the responsible application and authoritative evidence. Obtain the source repository location from documented setup or the contributor; do not assume a personal checkout exists.
- Record the application repository and revision, relevant file/symbol, and observation date in safe review evidence.
- Trace UI labels through handlers, validation, permission checks, query filters, and relevant tests as needed. A label or matching string alone does not prove behavior.
- Check important qualifications: one event versus a recurring series, profile versus workspace membership, saving versus sending, and source records versus cached downstream reports.
- Classify the claim as **verified**, **contradicted**, or **not yet verified**. State whether verification was code inspection, a test, authoritative guidance, or observed UI.
- Code presence is not proof of production deployment. Do not describe a source-reviewed flow as live-tested. If code is unavailable, use other authoritative evidence and disclose the limit; do not fabricate confirmation.

Example: for a future-date calendar instruction, inspect how the selected date affects the event query, not only the date-picker definition.

Use read-only inspection and safe local tests. Do not change production data, submit real workouts, alter permissions, install integrations, or send messages to verify documentation. Do not copy private code excerpts, private source locations, credentials, contact details, or raw screenshots into public review evidence.

## Review source tracking

Apply the contributor guide’s source-to-article tracking contract. Check changed articles against `maintenance/source-map.json`, including path coverage, status, inspected revisions, review date, and limitations. Missing mappings are coverage gaps. Automated scan progress is not article accuracy review and must not advance its baseline.

## Review presentation

Apply the shared checklist to the rendered output, not just Markdown. Inspect changed articles at desktop and phone widths, including their embedded homepage reader presentation. For tabbed articles, open the relevant tabs.

Check step order, heading hierarchy, tables, command and UI-label formatting, captions, image readability, alternative text, illustration labels, and highlight alignment. Check that related links lead to maintained coverage rather than duplicate instructions. Screenshots cannot substantiate behavior hidden behind a control.

For new or replacement Slack media, verify compliance with the contributor guide’s [required capture and presentation standard](../../../src/content/docs/contributing.md#standard-slack-preview-capture), including Builder provenance, F3 branding, compact annotated presentation, and responsive highlight alignment. A custom-rendered imitation does not satisfy the Builder requirement. Check that capture-method and synthetic-data disclaimers remain in review evidence, not reader-facing captions, alternative text, or prose, as required by the shared guide.

Run the checks documented in the contributor guide. Run navigation tests when changes affect the reader or site behavior. Report commands actually run separately from suggested or unavailable checks. Existing CI checks structural validity, not factual truth.

## Report findings

Give a concise scope and evidence summary, followed by actionable findings. Each finding needs:
- Article/location and the specific claim or presentation defect.
- Reader impact and supporting evidence.
- A suggested correction that is itself supported, or the verification needed before choosing wording.

Separate confirmed defects from verification gaps and optional editorial suggestions. Consolidate duplicates. Report missing application-source access or authenticated UI coverage explicitly; never turn uncertainty into a confident correction.

Review alone does not authorize edits, public posting, commits, or PR-state changes. Follow the requested publication mode and repository authorization. Human maintainers approve merging and publication.
