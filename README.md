# F3 Nation Help Center

A shared home for practical guidance on using F3 Nation’s technology: frequently
asked questions, troubleshooting articles, and step-by-step guides for PAX and
the volunteers who support their regions.

## Who this is for

- **All PAX:** find workouts, manage an F3 profile, use the Nation Slack app,
  and understand attendance and statistics.
- **Qs and Site Qs:** manage Q commitments, preblasts, backblasts, and workout
  information.
- **Regional administrators and ITQs:** configure regional tools, maintain
  accurate records, and help PAX resolve problems.

Articles should clearly identify actions that require editor or administrator
permissions. Where a task is supported both on the web and in Slack, show both
routes and explain meaningful differences.

## Project approach

The help center is being developed from an Astro Starlight proof of concept.
The approach uses Markdown and MDX for articles, Git for change history, and
pull requests for review. Starlight provides the documentation layout and
build-time search; the public reading experience is designed around finding
answers by task and topic.

This repository is the destination for that work. It currently contains the
project introduction only; the site source, migrated articles, build checks,
and publishing configuration are not installed here. There are no local build
or development commands to run yet.

Content and media should remain portable rather than depend on a proprietary
knowledge-base format. Screenshots need descriptive alternative text, and
instructional videos need captions or a transcript. Large video originals
belong in maintained media storage rather than the source repository.

## Contributing

Contributions use forks and pull requests, including contributions from
maintainers. Propose focused changes that a reviewer can verify in one sitting.
Describe the reader-facing improvement and how to check it. Human maintainers
review and merge changes; access to the repository does not make unreviewed
content authoritative.

For each article:

- State the task, intended audience, and any permission requirements.
- Prefer clear steps and meaningful links over unexplained tool names.
- Preserve links and attribution to supporting documents.
- Distinguish verified behavior from reported issues, planned features, and
  procedures that have not been tested in the live application.
- Check that screenshots, examples, and instructions are appropriate for a
  public audience.

## Sources, privacy, and AI assistance

Slack discussions, documents, application behavior, and source-code references
can inform articles. Detailed source provenance belongs in a separate,
access-controlled record so guidance can be checked and maintained without
exposing private discussions.

Do not commit private Slack archives, Slack-post attribution or links,
credentials, sign-in codes, personal contact information, or unredacted private
screenshots. Public document citations do not grant readers access to those
documents; their original sharing permissions still apply.

AI agents may help discover topics, reconcile sources, and draft article
changes. Their proposals follow the same pull-request review process as human
contributions. An agent’s summary is not proof that a procedure works or that a
feature is deployed.

## Hosting

GitHub Pages is the proposed public hosting target. Repository visibility,
website publication, custom domains, and deployment settings are separate
choices. This introduction does not enable hosting, change DNS, or publish a
website.
