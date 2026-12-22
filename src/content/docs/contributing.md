---
title: Contributing to the help center
description: How to propose, write, verify, and maintain useful F3 technology guidance.
audience: Contributors
reviewStatus: Contributor workflow; changes require maintainer review
apps: []
---

## Quick start

1. Search the help center for the question, tool, and related terms.
2. Update the closest existing article, or propose one focused new article.
3. Verify the answer and write for the person doing the task.
4. Preview it, check links and privacy, and open a pull request from a focused branch. Contributors without repository write access use a fork.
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

Write like a helpful person explaining the task to another PAX. Say what to do, what happens, and what to check. Avoid stiff, abstract, or scolding language. Do not invent regional approval rules or add generic warnings just because an action changes something. Include a caution when it explains a specific, verified consequence—for example, “Changing the weekday can clear future Q assignments. Record them before saving.”

Prefer “Confirm the correct AO and date before closing the event” over “Having a control available is not a substitute for your region’s decision about whether the workout should run.” Keep implementation and review-process details out of reader instructions unless they help the reader complete the task.

## Use consistent terminology

Use the same name for the same thing in titles, descriptions, steps, captions, and links. Check the relevant handbook and [app labels](#app-labels) before introducing a new term. If readers search for a common alternative, explain it once, then use the preferred term.

- **Products:** Use **F3 Nation Slackbot** on first mention and **Slackbot** for short. The app appears as **F3 Nation** in Slack. Use **Slack** for the platform and **Slack workspace** for a community’s space. Use **F3 Admin** for the website, not for a person. Distinguish **F3 Map**, **F3 Near Me**, and **Region Pages**. Use **F3 Me** for the profile website and **PAX Vault** for the stats tool.
- **Access and leadership:** A **Regional Admin** has the **Admin** role for a region in F3 Nation. Name the organization for other **Admin** or **Editor** assignments. A Slack workspace admin is a different role. Use **Regional ITQ**, **Sector ITQ**, **Site Q**, **Q**, and **Co-Q** for the corresponding responsibilities, not as synonyms for access.
- **People and profiles:** Use **PAX** for one or more participants and **FNG** for a newcomer. Write “posting downrange” for visiting another region and **Downrange** for the Slackbot menu. Distinguish an **F3 Nation profile** from a Slack account or workspace membership. Write **F3 name** and **home region** in prose, but **F3 Name** and **Home Region** when quoting those fields in F3 Me.
- **Workouts:** An **AO** (Area of Operations) is the workout group; its **location** is where it meets. Use **series** for a recurring schedule, **event instance** for one date, and **one-off event** for a workout outside a series. A **preblast** announces a workout; a **backblast** records it. An **HC** expresses intent, not attendance. Use **Off-The-Books** for the event tag, not as a synonym for a private or unscheduled event.

Match on-screen wording even when it differs from prose. For example, write “Select **Admin** for the region to make someone a Regional Admin” and “Check **Region Admins** in Slack.” Preserve commands, API identifiers, and quoted titles. When renaming a heading, keep its old anchor working and update related link text.

## Build a clear task guide

Use [Create, edit, or reschedule a single AO event](../admin/manage-single-events/) and [Close or reopen an AO event](../admin/close-workout/) as examples. Apply this approach to human-written and agent-assisted articles:

1. **Lead with the task.** State what the reader can do and whether it changes one event or a recurring series.
2. **Keep prerequisites short.** Use bullets for required access and anything the reader needs ready. Name the actual application role; distinguish it from a leadership title when that matters.
3. **Show the whole path.** Start with the full command or entry point, then name the menus and buttons in order. When both Slack and the web UI support a task, show both paths in clearly labeled sections. Give each path’s required access, steps and result. If only part of the task is available in one tool, explain where to switch and why. Use the same path for related actions such as closing and reopening.
4. **Write actions, not commentary.** Use short numbered steps, one action or closely related action group per step. Put field choices in bullets and several options in a small table. Give one short example where useful; remove repeated checks and explanations.
5. **Include screenshots for each supported path.** Group related steps into [numbered visual walkthroughs](#numbered-visual-walkthroughs). Show how to reach the control as well as what to change. Use a consistent synthetic example throughout. Follow the [web UI capture standard](#web-ui-screenshots) or the [Slack capture standard](#standard-slack-preview-capture); keep complete relevant controls visible and explain any omitted fields in review evidence.
6. **Finish with the result.** Say what to check after saving and what changed. Describe specific consequences briefly, without adding speculative warnings or implementation details.
7. **Link related tasks.** Link from the handbook to the focused guide, and link to existing guides for closures or recurring changes instead of repeating them. End help instructions with “Still need help?” and [Find your Regional ITQ](../pax/organization-and-itqs/#quick-start-find-someone-who-can-help); keep fallback support instructions in that destination.
8. **Make it findable.** Use reader terms naturally in the title, description, headings, and text—for example, “reschedule,” “change time,” and “move a workout.” The current homepage searches article text; do not add unsupported tag fields or a list of stuffed keywords. Try those searches in the preview and confirm the guide appears.

Before submitting, follow the verification and reviewer checklists below, including phone and desktop views of both the standalone article and homepage reader. Keep source revisions, capture details, and untested behavior in review evidence rather than turning the article into a report about how it was written.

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

For a handbook, optionally list broad homepage searches in the article metadata, for example `handbookQueries: [password, "password vault"]`. The handbook moves to the top only if it matches the search and active filters. The whole query must match after normal search processing, so “passwords” works like “password” but “forgot master password” keeps its usual ranking. When both handbooks list the same query, the PAX handbook comes first unless the reader filters to admins. Check both broad and specific searches in the preview.

For a focused guide, use `taskQueries` only when a specific search leads readers to the wrong article. For example, `taskQueries: ["/fng", "battle buddy"]` points those searches to registration and follow-up, not regional setup. The same whole-query and filter rules apply. Check that longer searches still find related tasks.

## App labels

Audience describes **who** an article is for; topic describes **what** it covers; `apps` describes **which products** its guidance applies to. App labels appear directly below the title separator in an opened article, in the homepage reader and on standalone articles. Editor/admin requirements follow the app labels in the same wrapping row; use audience metadata instead of adding a separate leading permission pill. Keep app and permission pills off the main article cards. App pills use distinct colors, with Region Pages retaining its purple label color; permission pills use black with white text. Always retain the text labels so meaning does not depend on color. The App filter combines with the role filter and search; only apps assigned to browsable articles appear as choices.

Use an explicit list in every article's frontmatter, for example `apps: [slackbot]` or `apps: [me, slackbot]`. Use the exact IDs below; unknown IDs and duplicate labels fail the build.

| App ID | Display label |
| --- | --- |
| `slackbot` | Slackbot |
| `me` | F3 Me |
| `map` | F3 Map |
| `admin` | F3 Admin |
| `auth` | Sign-in |
| `region-pages` | Region Pages |
| `homepage` | F3 Nation website |
| `api` | API |

Choose labels from the article's substantive instructions or explanation, not incidental links or hidden backend dependencies. A guide showing profile updates on both F3 Me and Slack gets both labels. A direct API integration guide gets `api`; an ordinary Slack procedure does not get `api` just because the bot calls an API. Use `auth` for guidance about the sign-in service itself, not every article that requires signing in.

Use `apps: []` for general guidance or tools outside this list; an empty list means no specific app classification, not support for every app. Do not force PAX Vault or the organization directory into an unrelated category. Propose additional app IDs to a maintainer when needed. F3 Me means me.f3nation.com; it is separate from the future standalone app. Add that product only when its identity and guidance are established.

Preserve existing article URLs when adding labels. Labels do not establish deployment, permissions, or accuracy review; metadata-only classification must not advance source accuracy-review revisions or dates.

## Verify the answer

Check current authoritative guidance, application UI, and relevant implementation where available. Record the source revision or observation date and what was actually checked in the review evidence. Code inspection confirms implementation, not necessarily what is deployed in production.

Slack questions are useful leads, not automatic proof. Distinguish confirmed behavior, a reported issue, a workaround, and a planned feature. Never invent UI steps, permissions, refresh times, or availability. If you cannot verify a detail, omit unsupported instructions and tell the reviewer what remains uncertain.

Keep detailed private evidence outside the public repository in approved access-controlled storage. Use public citations only when appropriate for readers. Describe implementation behavior directly and use relative links for supporting files in this repository; do not add GitHub URLs to article prose. Do not publish private message links or attribution.

## Maintain source-to-article tracking

Maintain `maintenance/source-map.json` alongside article changes. This is a review aid, not a freshness guarantee or a replacement for the evidence checks above. It stays outside published article content, but is still committed repository data: include only source identifiers approved for public disclosure. Keep sensitive provenance in approved private storage.

The version 1 JSON contract is a root object with `schemaVersion: 1` and an `articles` array. Each article appears at most once. All fields below are required; unknown review values are explicit `null`, never inferred from a scan.

| Field | Meaning |
| --- | --- |
| `article` | Exact existing repository-relative article path under `src/content/docs/`, including extension; use `/` separators. |
| `status` | `verified`, `provisional`, or `external-only`, as defined below. |
| `sources` | Array of source objects, each containing `repository`, `paths`, and `accuracyReviewedRevision`. Use one object per repository. |
| `sources[].repository` | Canonical `owner/repo` identifier, not a local checkout path or URL. |
| `sources[].paths` | Nonempty array of repository-root-relative, case-sensitive path patterns. `*` matches zero or more non-slash characters, `?` one non-slash character, and `**` as a complete segment matches zero or more segments. No leading slash, `..`, negation, braces, or other glob syntax. Literal paths are allowed; `src/foo*.ts` matches both `src/foo.ts` and `src/foobar.ts`, but not `src/foo/bar.ts`. |
| `sources[].accuracyReviewedRevision` | Full immutable Git commit SHA actually inspected for the article's accuracy, or `null` if not inspected. Not the latest fetched or scanned revision. |
| `accuracyReviewedAt` | UTC calendar date (`YYYY-MM-DD`) of the last substantive article accuracy review, or `null` if none. |
| `limitations` | Nonempty plain-language description of review scope, missing evidence, and deployment/UI limitations; explicitly say when none are known. Do not include private evidence. |

**Verified** means a contributor substantively reviewed the article's claims against every listed source at the recorded revisions and disclosed limitations; every source revision and the review date must be non-null, and sources must be nonempty. It does not mean production-tested or permanently current. **Provisional** means the mapping or accuracy evidence is incomplete; list candidate sources where known and explain gaps. Empty sources and null review values are allowed. **External-only** means the article is supported by authoritative non-code evidence rather than mapped application code: use an empty sources array, describe the safe evidence type/date and limitations, and record the accuracy review date only when that review occurred. This status is not itself an accuracy endorsement.

For a new or changed article, add or update its entry, review path coverage, and record only evidence actually checked. Do not advance revisions or dates for formatting-only edits, a successful build, or an automated scan. Preserve the last substantive review baseline when raising a concern; change status to provisional and describe what needs rechecking. Update article paths on approved moves and remove entries for deleted articles. Existing unmapped articles are **unknown coverage**, not verified or unaffected. Backfill is separate work; an empty initial array is intentional and does not claim full coverage.

### Automated scans are separate checkpoints

A future report job must keep its per-repository last-scanned revision and scan time in separate workflow-owned state, not in this mapping. Comparing changed paths with these patterns identifies candidates for human review, not confirmed documentation defects. Missing mappings, inaccessible sources, failed comparisons, and uncertain matches must be reported as coverage gaps, not clean results. A scan checkpoint may advance after successful scanning without advancing any article accuracy-review baseline.

A watcher may report candidates only. It must not automatically edit articles or mappings, mark accuracy reviewed, commit corrections, merge, or publish. Human review remains required. Source repository access is read-only for this contribution workflow; do not change application code, comments, PRs, settings, or deployments to maintain help-center tracking.

## Maintain homepage notices

Use `src/data/notices.json` for short, temporary homepage notices. Keep detailed, lasting guidance in a linked article; do not copy the full article into the notice. Changes use the normal focused branch, review and PR process. Do not add a notice solely because a source scan found a candidate.

Each notice needs a unique lowercase hyphenated `id`, `severity` (`action-required` or `known-issue`), short `subject`, reader-friendly `title`, one-sentence `summary`, existing browsable `article` ID without a slash prefix or extension, responsible `owner`, `reviewedAt` date, `status` (`active`, `resolved`, `withdrawn`), and explicit UTC `startsAt`/`expiresAt` timestamps such as `2026-12-14T00:00:00Z`. Start must precede expiry. Build validation rejects malformed windows, missing owners, duplicate IDs and missing article destinations.

Use **Action required** when readers need to take a concrete step; use **Known issue** for awareness or a workaround. Explain who is affected without assuming technical knowledge. Verify the notice and article against current evidence; record code dependencies in the article’s source mapping. Do not infer deployment or resolution from a merged source change.

The display window includes its start and excludes its expiry. Active records are included in the static page, including future notices, and the browser checks visibility at load, at the next start/expiry boundary (or within a minute), and when the tab becomes visible. This allows activation and expiry without another deployment. Visibility depends on the visitor’s device clock and JavaScript; with JavaScript unavailable notices remain hidden. This is a help-center notice area, not a guaranteed emergency-notification service.

The owner should review each notice before its expiry, update `reviewedAt` only after actual review, and extend the window through a reviewed PR if still needed. Expiry means **stop featuring**, not **resolved**. Mark a confirmed resolution `resolved`, or an incorrect/retracted notice `withdrawn`, to remove promotion on the next deployment. Keep the article available and update any resolved/completed wording separately; do not automatically delete or mark it resolved. Remove old notice records when no longer useful; Git history retains their changes.

Run `node --test scripts/notices.test.mjs`, the documentation checks below and `npm run test:e2e`. Inspect desktop and phone presentation, both severity labels, article links and expiry behavior. Do not publish example alerts as real incidents.

## Article templates

Copy the metadata below into a new Markdown article. Replace every example value, choose an existing topic, and describe the actual review state—do not mark an unreviewed draft as verified. The title metadata supplies the page heading; start body sections at `##`.

```yaml
---
title: "Describe the task or symptom"
description: "One sentence explaining what the reader will learn."
audience: "PAX"
reviewStatus: "Draft; awaiting maintainer review"
topic: "Troubleshooting"
apps: [slackbot]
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

### Numbered visual walkthroughs

For a multi-step task, give each decision its own tile: a step number, a short action heading, one sentence about what to do or notice, and a matching view of the control. Keep the words selectable and the instructions usable without images. Aim for **01 → 02 → 03**, not a quota. Split a longer task at a natural break; leave a simple check as text.

For example, show how to find a recurring workout with the same synthetic record throughout:

1. **Find the workout.** Enter part of the name in **Events**. Show the search, filters and matching row.
2. **Open the row.** Select the workout name, not the three-dot menu. Highlight the row rather than repeating the whole search screen.
3. **Check the record.** Match the name and AO in **Edit Event** before changing anything. Show both fields together.

Put the expected result below the group. If readers can undo the change, explain how. Avoid a second list that repeats the tiles or a separate screenshot just to point out **Save Changes**.

- **Group by app.** Label the group with the task and product. Use a pale blue-gray background with deep red numbers for F3 Admin and pale lavender with plum numbers for Slack. Keep the product name visible; color alone cannot identify the route.
- **Keep the controls legible.** Pair text and image side by side when space allows. On narrow screens, stack each image directly below its step. Use consistent padding, rounded corners and a subtle drop shadow. Keep numbers, headings and captions out of the image so they can wrap and scale.
- **Use Desktop and Mobile switch buttons for each visual route.** When both captures exist, put them in one switchable group—not consecutive Desktop and Mobile sections. Use the shared Starlight `Tabs` and `TabItem` components, with tabs labeled **Desktop** and **Mobile**, as in [Region Pages](../pax/region-pages-quick-guide/#get-started). Keep each group independent; switching device views must not change the app route or another group’s selection. Show the same task and result using each layout’s actual controls. A resized desktop capture is not a mobile view. If the steps are identical and text alone suffices, use one responsive checklist.
- **Keep the full context available.** Pair detail crops with a descriptive link such as **View the full Edit Event form**. Prefer a zoomable dialog that closes with a visible button or Escape and returns focus to the link without losing the reader’s place. Keep a direct image link as a fallback.

Use the shared tabs in an MDX article; do not add article-specific scripts or styles. Keep ordinary full-image links within each tab. Do not use separate stacked device sections as a substitute for the switch buttons. If a device view cannot be verified, show only the supported view and report the gap in review evidence. Follow the capture standards below for each view; a labeled illustration does not replace a required Slack capture.

### Web UI screenshots

For both human and AI contributors, keep enough of the screen for readers to recognize where they are and what to select. Crop out browser chrome and unrelated content, not the context around the action.

- **Lists and searches:** Keep the page heading, search box, relevant filters, column headings and a complete example row or empty result. Include the action button in its normal position.
- **Forms:** Show the full dialog from its title through the action buttons, including the record name, nearby fields, help text and any disabled controls that matter. Don’t show a field or **Save Changes** button in isolation. If a long form is hard to read, use overlapping views with a shared field for orientation.
- **Privacy and readability:** Use synthetic values rather than cropping away identifying labels. Highlight the controls used in the step. Check the result on desktop and phone, standalone and in the homepage reader. If details are small, link to the full-size, privacy-reviewed screenshot. See [Rename a region](../admin/rename-region/#rename-in-f3-admin) for an example.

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

Use a focused branch and a pull request. Maintainers with repository write access may push feature branches directly to this repository; contributors without write access use a fork. Do not push changes directly to the default branch. Edit the existing source or add an article under `src/content/docs`, then open a pull request. GitHub's file editor is also an option for small text changes; select a new branch and follow the branch/pull-request flow rather than editing the default branch directly.

Explain the reader-facing change, existing coverage you checked, supporting verification, and unresolved questions. Include a **How to test** section with checks actually run, reproducible preview steps, expected results, and relevant limitations. A maintainer reviews and merges; contributors and AI agents do not bypass that review.

### Submission checklist

- [ ] Existing coverage checked; no competing copy of the answer.
- [ ] Specific sentence-case title, accurate metadata, existing topic, applicable app labels.
- [ ] Answer first; steps, permissions, and consequences are clear.
- [ ] Both Slack and web UI paths covered where applicable, with screenshots for each path or a documented capture gap.
- [ ] Behavior and UI terminology verified, or limitations disclosed.
- [ ] Source mapping added or updated under the tracking contract; review baseline reflects actual accuracy review, not scan progress.
- [ ] Links, screenshots, examples, and citations safe for public reading.
- [ ] Walkthroughs use the same example across steps. Paired Desktop and Mobile captures use switch buttons within one group; both directions work in the standalone article and homepage reader. Views match their labels, or missing views are disclosed.
- [ ] Web UI screenshots show the page or dialog context, not isolated controls.
- [ ] Slack media follows the required Builder capture and annotated presentation standard above, including the F3 logo.
- [ ] Build and link checks pass; changed pages inspected.
- [ ] Preview links open the full-site homepage with search and navigation, not only an isolated article; changed articles also checked in the homepage reader.
- [ ] Pull request explains verification and remaining questions.

## Reviewer checklist

Use this checklist when reviewing an article or a proposed correction. Apply the editorial standards above rather than a separate set of style rules.

- **Accuracy:** Check changed behavioral claims against authoritative guidance, current UI, and relevant application code where available. Trace a control to its behavior, permissions, and validation—not just its label. Record the source revision or observation date in safe review evidence.
- **Evidence:** Mark claims as verified, contradicted, or not yet verified. Distinguish code inspection from a live procedure test; implementation does not prove production deployment. Flag missing evidence rather than guessing.
- **Source tracking:** Check the maintained mapping against the contract above: article path, source coverage, status, inspected revisions, review date, and limitations. Do not accept scan checkpoints as accuracy evidence; flag unmapped coverage.
- **Clarity and formatting:** Check [consistent terminology](#use-consistent-terminology), the answer, step order, headings, tables, exact UI labels, command formatting, audience, and existing coverage against this guide.
- **Rendered output:** Inspect changed pages on desktop and phone, both standalone and in the homepage reader. For [visual walkthroughs](#numbered-visual-walkthroughs), check the default view, switch each group both ways and verify neighboring groups stay put. Check keyboard access, visible selection, wrapping and contrast in light and dark themes. Open, zoom and dismiss any full-form dialog; confirm focus and reading position return. Check screenshot readability, highlight alignment, alternative text, captions, and illustration labels.
- **Privacy:** Inspect text and images for personal information, real invitation links, private conversations, and credentials. Keep private provenance outside public submissions.
- **Checks and handoff:** Confirm the documented build and link checks; use navigation tests when site behavior changes. Report what was actually checked and what remains uncertain. Maintainers own merge and publication decisions.

A useful finding identifies the article and specific problem, explains the reader impact, supplies safe supporting evidence, and proposes a supported correction or names the missing verification. Separate confirmed defects, verification gaps, and optional suggestions.

AI-assisted reviewers follow the repository's KB review skill, referenced in its agent instructions. Humans can use this checklist directly; no AI tool or skill installation is required.

## Publication and maintenance

Edited locally, previewed, submitted for review, merged, and published are different states. The repository workflow checks pull requests and publishes successful `main` builds through GitHub Pages. Merging triggers that workflow; confirm the deployment job succeeded before calling a change live. Local edits and previews are not publication.

When a tool changes, update affected instructions, screenshots, handbook sections, and cross-links together. Report outdated guidance even if you cannot supply the fix. Use Git history to understand changes and propose a revert when needed; do not rewrite shared history to undo published guidance.
