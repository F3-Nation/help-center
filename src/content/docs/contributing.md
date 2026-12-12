---
title: Contributing to the help center
description: How to propose, write, verify, and maintain useful F3 technology guidance.
audience: Contributors
reviewStatus: Contributor workflow; changes require maintainer review
---

## Quick start

1. Search the help center for the question, tool, and related terms.
2. Update the closest existing article, or propose one focused new article.
3. Verify the answer and write for the person doing the task.
4. Preview it, check links and privacy, and open a pull request from your fork.
5. A human maintainer reviews and merges it. Merging to `main` triggers GitHub Pages publication after successful checks and deployment.

These editorial standards apply to people and AI-assisted contributions alike.

## Contribute without writing Markdown

Send a maintainer the question or correction, the intended audience, what you believe the answer is, and how you verified it. Include the existing article title if relevant. Rough notes are welcome; you do not need a finished article or development environment.

Share private evidence through an approved private route, not a public issue or pull request. A maintainer can turn the evidence into a safe, reviewable draft. Do not submit passwords, tokens, or sign-in codes.

## Check before creating an article

Search by the reader's symptom and by the product name. Try synonyms: a missing workout might already be covered under events, calendar images, or delayed updates. Read the relevant handbook and troubleshooting articles, not only matching titles.

Contributors with a local checkout can search the source too:

```sh
rg -n -i 'calendar|missing event' src/content/docs
```

Update an existing explanation when it answers the same question. Add a short cross-link when another topic needs the answer. Create a new article when it serves a distinct task or problem; do not copy a handbook section into a second page. Keep established filenames and URLs when changing titles. Coordinate necessary moves and redirects with a maintainer.

## Pick the right format

- **Quick answer:** a focused question with its answer first.
- **How-to:** one goal, prerequisites, numbered steps, and an expected result.
- **Troubleshooting:** a symptom, checks in useful order, likely causes, and escalation details.
- **Handbook:** a broader reference with a quick start and linked task sections. Extend the existing handbook rather than creating a competing one.

## Titles and writing style

Use sentence case: capitalize the first word, proper product names, and acronyms such as F3, PAX, AO, and ITQ. Do not capitalize every word or use ALL CAPS for emphasis.

Make titles specific and searchable. “An event is missing from a Slack calendar image” is clearer than “Calendar problem.” Use a task title such as “Update your profile photo” for instructions. Avoid vague titles, unexplained internal terminology, and promises such as “instant fix.”

Start with the answer or outcome. Use short paragraphs, direct language, and numbered steps for sequences. Explain unfamiliar terms on first use. Match actual UI labels exactly and put button or field names in **bold**; format commands with backticks. Separate PAX actions from administrator actions. Explain consequences before a consequential step, and do not imply a role automatically grants application permissions.

## Audience, topic, and location

Use the existing article metadata and nearby articles as your reference:

- `pax/`: ordinary PAX tasks and guides.
- `admin/`: regional administration and permission-dependent configuration.
- `troubleshooting/`: diagnosing symptoms and getting help.

Choose the existing audience label that accurately describes the article, such as `PAX` or `Admin required`. An audience label is descriptive, not access control: articles must still be safe for public reading.

Reuse an existing topic with exactly the same spelling and capitalization. Inspect current values before selecting one:

```sh
rg '^topic:' src/content/docs
```

Use `Handbooks` for the broad handbooks, not every short how-to. Propose a new topic to a maintainer only when existing topics do not fit a meaningful group of content. Topic metadata feeds the homepage filters; spelling variations can create unintended categories.

## Verify the answer

Check current authoritative guidance, application UI, and relevant implementation where available. Record the source revision or observation date and what was actually checked in the review evidence. Code inspection confirms implementation, not necessarily what is deployed in production.

Slack questions are useful leads, not automatic proof. Distinguish confirmed behavior, a reported issue, a workaround, and a planned feature. Never invent UI steps, permissions, refresh times, or availability. If you cannot verify a detail, omit unsupported instructions and tell the reviewer what remains uncertain.

Keep detailed private evidence outside the public repository in approved access-controlled storage. Use public citations only when appropriate for readers. Describe implementation behavior directly and use relative links for supporting files in this repository; do not add GitHub URLs to article prose. Do not publish private message links or attribution.

## Article templates

Copy the metadata below into a new Markdown article. Replace every example value, choose an existing topic, and describe the actual review state—do not mark an unreviewed draft as verified. The title metadata supplies the page heading; start body sections at `##`.

```yaml
---
title: "Describe the task or symptom"
description: "One sentence explaining what the reader will learn."
audience: "PAX"
reviewStatus: "Draft; awaiting maintainer review"
topic: "Troubleshooting"
---
```

### How-to body

```markdown
A short statement of what this procedure accomplishes.

## Before you start

Required access, tools, and relevant prerequisites.

## Steps

1. Describe the first verified action.
2. Describe the next action using the actual UI label.

## Check the result

Explain what success looks like and any verified processing delay.

## If it does not work

Give useful checks and link to related troubleshooting or help.
```

### Troubleshooting body

```markdown
Describe the symptom and give the most useful first check.

## Check these things first

1. Confirm the affected tool, account or region, and record.
2. Check the most likely cause before retrying or recreating data.

## What the result means

Distinguish configuration, intentional filtering, and possible failures.

## Still missing or broken?

Explain who to ask and what evidence helps, without sharing private data.
```

For a quick answer, use the same metadata followed by the answer, necessary caveats, and related links. Omit template sections that do not help the reader; do not leave placeholder text.

## Links, images, and video

Use descriptive link labels and relative article links that follow nearby examples. Link to the maintained explanation instead of duplicating it. Check anchors after changing section headings.

Put reviewed images in `public/media` and reference them using the site's `/media/` prefix. Use descriptive, lowercase, hyphenated filenames, useful alternative text, and captions explaining what to notice. Prefer focused screenshots beside the relevant steps, not full-screen captures of unrelated content. Check readability on a narrow screen.

Remove personal contact details, private conversations, emergency information, invite links, credentials, and sign-in codes before adding media. Use synthetic examples where possible. Label mockups and illustrations as such; never present them as screenshots of a working application. Keep originals and private source evidence outside Git. When a UI changes, update or remove misleading screenshots.

For Slack Block Kit screenshots and source-based UI previews, **use Slack’s Block Kit Builder** to render the source-generated payload with synthetic data. Do not substitute a custom HTML/CSS renderer or an AI-generated imitation. Record Builder provenance and verification limitations in review evidence; captures do not verify live interactions, permissions, or deployment. If the Builder is inaccessible, report the blocker and leave the capture pending rather than silently substituting another renderer. An alternative requires explicit maintainer approval.

### Standard Slack preview capture

1. Generate the relevant Block Kit payload from checked application source with synthetic data; record the revision and capture date in private review evidence.
2. Load it into Slack’s Block Kit Builder using the matching surface and light mode. Compare the rendered controls with the source payload, including optional fields and footer buttons; remove Builder-added defaults that are absent from the source. Disclose any preview-only compatibility adjustments.
3. Use the existing F3 logo from `public/media/f3-logo.svg` in the preview’s app-icon/header position instead of the Builder’s generic icon. This is a capture-only branding adjustment, not a change to app configuration. Do not redraw the logo.
4. Capture only the complete form or relevant message, with consistent padding, readable native Slack text, and no Builder editor, toolbar, hover controls, clipped content, or unrelated workspace UI. Match nearby screenshots; do not rebuild the controls in custom HTML/CSS.
5. Format the capture using the existing `annotated-screenshot` wrapper, as in [My calendar is blank](../troubleshooting/blank-calendar/). This required presentation keeps the form compact and centered (maximum 340px), with the shared rounded border and subtle shadow. Do not stretch it to the article width or add a separate screenshot stylesheet.
6. Outline the controls explained by the adjacent steps with the existing `screenshot-highlight` overlays: red rounded outlines, positioned using percentages relative to the image. Mark overlays `aria-hidden="true"`; keep the instructions and useful alternative text available without relying on color. Highlight only relevant controls and verify alignment at desktop and phone widths.
7. Add descriptive alternative text and a useful caption explaining what the reader should notice. Do not include capture-method disclaimers such as “Block Kit Builder preview with synthetic data, not a live Slack screenshot” in article captions, alternative text, or surrounding prose. Keep capture provenance, synthetic-data details, and live-testing limitations in review evidence, not reader-facing instructions. Inspect the image and the article on desktop and phone, standalone and in the homepage reader.

Do not use **Preview in Slack** or send requests merely to capture documentation. Keep source payloads and original captures outside published sources; publish only privacy-reviewed media.

Videos need captions or a transcript. Keep large original recordings in maintained media storage rather than the repository; use approved links or supported embeds.

## Local setup and checks

Use the Node version in `.nvmrc` and install dependencies with `npm ci`. From the repository root, run:

```sh
npm run build
npm run check:links
npm run dev -- --host 127.0.0.1 --port 8953 --background
```

Open the local help center at `http://127.0.0.1:8953/`. If the port is occupied, choose another unused port; do not stop someone else's server. Inspect the changed article, related links, headings, tables, images, and mobile layout. Stop only your own dev server with `npm exec astro dev stop` when finished. See the repository README for checking generated full-article search with a production preview.

A successful build and link check do not verify the instructions themselves. Manually check the documented procedure where authorized, or disclose that verification limitation.

## Submit and review

Use a fork and focused branch, including for maintainer contributions. Edit the existing source or add an article under `src/content/docs`, then open a pull request. GitHub's file editor is also an option for small text changes; select a new branch and follow the fork/pull-request flow rather than editing the default branch directly.

Explain the reader-facing change, existing coverage you checked, supporting verification, and unresolved questions. Include a **How to test** section with checks actually run, reproducible preview steps, expected results, and relevant limitations. A maintainer reviews and merges; contributors and AI agents do not bypass that review.

### Submission checklist

- [ ] Existing coverage checked; no competing copy of the answer.
- [ ] Specific sentence-case title, accurate metadata, existing topic.
- [ ] Answer first; steps, permissions, and consequences are clear.
- [ ] Behavior and UI terminology verified, or limitations disclosed.
- [ ] Links, screenshots, examples, and citations safe for public reading.
- [ ] Slack media follows the required Builder capture and annotated presentation standard above, including the F3 logo.
- [ ] Build and link checks pass; changed pages inspected.
- [ ] Preview links open the full-site homepage with search and navigation, not only an isolated article; changed articles also checked in the homepage reader.
- [ ] Pull request explains verification and remaining questions.

## Reviewer checklist

Use this checklist when reviewing an article or a proposed correction. Apply the editorial standards above rather than a separate set of style rules.

- **Accuracy:** Check changed behavioral claims against authoritative guidance, current UI, and relevant application code where available. Trace a control to its behavior, permissions, and validation—not just its label. Record the source revision or observation date in safe review evidence.
- **Evidence:** Mark claims as verified, contradicted, or not yet verified. Distinguish code inspection from a live procedure test; implementation does not prove production deployment. Flag missing evidence rather than guessing.
- **Clarity and formatting:** Check the answer, step order, headings, tables, exact UI labels, command formatting, audience, and existing coverage against this guide.
- **Rendered output:** Inspect changed pages on desktop and phone, both standalone and in the homepage reader. Open relevant tabs. Check screenshot readability, highlight alignment, alternative text, captions, and illustration labels.
- **Privacy:** Inspect text and images for personal information, real invitation links, private conversations, and credentials. Keep private provenance outside public submissions.
- **Checks and handoff:** Confirm the documented build and link checks; use navigation tests when site behavior changes. Report what was actually checked and what remains uncertain. Maintainers own merge and publication decisions.

A useful finding identifies the article and specific problem, explains the reader impact, supplies safe supporting evidence, and proposes a supported correction or names the missing verification. Separate confirmed defects, verification gaps, and optional suggestions.

AI-assisted reviewers follow the repository's KB review skill, referenced in its agent instructions. Humans can use this checklist directly; no AI tool or skill installation is required.

## Publication and maintenance

Edited locally, previewed, submitted for review, merged, and published are different states. The repository workflow checks pull requests and publishes successful `main` builds through GitHub Pages. Merging triggers that workflow; confirm the deployment job succeeded before calling a change live. Local edits and previews are not publication.

When a tool changes, update affected instructions, screenshots, handbook sections, and cross-links together. Report outdated guidance even if you cannot supply the fix. Use Git history to understand changes and propose a revert when needed; do not rewrite shared history to undo published guidance.
