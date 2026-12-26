<p align="center">
  <img src="public/media/f3-logo.svg" alt="F3" width="180" />
</p>

# F3 Nation Help Center

### Less tech friction. More time in the gloom.

Practical answers for the PAX—and the volunteers who keep F3’s technology moving.
From your first F3 Nation Slackbot command to regional administration, this project turns
hard-won answers into guidance the next guy can actually find.

**Find an answer. Learn the tools. Help the next PAX.**

[Explore the handbooks](#start-here) · [Contribute an answer](#bring-what-you-know) · [Run locally](#launch-your-local-copy) · [Contributor guide](src/content/docs/contributing.md)

> **Project status:** An actively developing Astro/Starlight prototype. Coverage
> and screenshots are still growing; this is not a complete migration of the pilot.
> The workflow validates pull requests and publishes successful main-branch builds to GitHub Pages.

## Start here

| Your mission | Your starting point |
| --- | --- |
| Get comfortable with the Slackbot | [PAX quick start and handbook](src/content/docs/pax/slackbot-guide.md) |
| Configure tools for your region | [Regional Admin handbook](src/content/docs/admin/slackbot-guide.md) |
| Find regional leadership or your ITQ | [Organization and ITQ guide](src/content/docs/pax/organization-and-itqs.md) |
| Understand missing data or delayed changes | [Troubleshooting updates](src/content/docs/troubleshooting/changes-not-showing.md) |
| Get help with something not covered | [Where to ask for help](src/content/docs/troubleshooting/get-help.md) |
| Make the knowledge base better | [Contributor guide and templates](src/content/docs/contributing.md) |

## Built for the people doing the work

- **PAX:** profiles, Slack tools, workout information, attendance, and statistics.
- **Qs and Site Qs:** Q commitments, preblasts, backblasts, and accurate event information.
- **Regional Admins and ITQs:** configuration, permissions, troubleshooting, and supporting your region.

The goal is useful guidance at two speeds: **a quick answer when you need it,
and a deeper handbook when you want to understand the options.** Permission-dependent
actions should be identified clearly. Where web and Slack routes are supported,
guides should explain their meaningful differences.

## Bring what you know

You do not need to be a developer—or a polished writer—to contribute.

**A recurring question. A confusing setting. A fix that finally worked.**
Those are all good starting points. Send a maintainer the question, the answer
as you understand it, and how it was verified. Keep private evidence in an
approved private channel rather than a public issue or pull request.

For source contributions, the flow is:

**Search → verify → write → preview → pull request → human review**

Use a focused branch and pull request. Maintainers with write access may use
repository feature branches; contributors without write access use forks. Update
existing coverage before creating another article. The
[shared contributor guide](src/content/docs/contributing.md) covers titles,
categories, article templates, screenshots, checks, and the review process.
It is the editorial reference for humans and AI-assisted contributions alike.
AI agents must also follow [the repository instructions](AGENTS.md).

## Plain text. Real history. No database required.

The answers live in Markdown and MDX. Astro and Starlight turn them into a
searchable, themed website; Git preserves the change history, and pull requests
make proposed changes reviewable.

- **Portable content:** articles remain readable outside the website.
- **Shared presentation:** the site handles layout, navigation, and styling.
- **Searchable answers:** the homepage supports topic/audience browsing and search.
- **Reviewable changes:** small corrections and full guides use the same workflow.

No database is needed to serve the articles. Content changes require rebuilding
the site; editing locally is not the same as publishing.

## Launch your local copy

Use the Node version specified in [.nvmrc](.nvmrc), then run from the repository root:

```sh
npm ci
npm run build
npm run check:links
npm run dev -- --host 127.0.0.1 --port 8953 --background
```

Open **http://127.0.0.1:8953/**.
If that port is occupied, use another unused port without stopping someone else’s service.

Manage your background dev server:

```sh
npm exec astro dev status
npm exec astro dev logs
npm exec astro dev stop
```

To inspect generated full-article search, build the site, stop your own dev
server, and serve the production output:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 8953
```

Stop that foreground preview with Ctrl+C. These commands run a local copy;
they do not publish a website.

## Know the terrain

| Location | What belongs there |
| --- | --- |
| [src/content/docs/](src/content/docs/) | Articles, handbooks, troubleshooting, and contributor guidance |
| [public/media/](public/media/) | Reviewed images and illustrations safe for public reading |
| [src/pages/index.astro](src/pages/index.astro) | Searchable help-center homepage |
| [src/styles/](src/styles/) | Shared site and article styling |
| [astro.config.mjs](astro.config.mjs) | Astro/Starlight configuration and navigation |
| [scripts/check-links.mjs](scripts/check-links.mjs) | Built internal-link and media checks |

## Trust is part of the product

A helpful answer needs more than confident wording. Verify UI labels, permissions,
and behavior. Distinguish current implementation from production deployment,
reported issues from confirmed causes, and planned features from available ones.

Slack discussions and source code can inform an article, but private source
provenance belongs in separate, access-controlled storage—not the public reading experience.
Do not commit private Slack archives, message attribution or links, credentials,
sign-in codes, personal contact information, or unredacted private screenshots.
Use synthetic examples where possible.

Screenshots need useful alternative text and captions. Videos need captions or
a transcript; large originals belong in maintained media storage, not Git.
Public document citations do not change the source document’s sharing permissions.

**Human maintainers review and merge. AI assistance does not bypass review.**

## Publication through GitHub Pages

GitHub Pages hosts the generated static site. Pull requests only build and test;
successful `main` builds upload `dist` and deploy through the `github-pages`
environment. A failed build, link check, or browser test prevents deployment.
The workflow can also be run manually from `main`. Confirm the deployment job
succeeded before describing a change as live.

### Initial hosting setup (repository administrator)

1. In repository **Settings → Pages**, select **GitHub Actions** as the build
   and deployment source.
2. In organization **Settings → Pages**, verify `help.f3nation.com` (or confirm
   its parent domain is already verified). The domain administrator adds and keeps
   the TXT record GitHub provides. Then set the repository custom domain.
3. Ask the domain administrator to add a DNS-only CNAME for `help.f3nation.com`
   pointing to `f3-nation.github.io` (no repository path).
4. Ensure the `github-pages` environment permits deployments from `main` only,
   and GitHub Actions is enabled with the workflow's actions permitted.
5. Run the workflow on `main`, or push to `main` to trigger it.
   Once DNS validation and certificate provisioning finish, enable **Enforce HTTPS**.
6. Open `https://help.f3nation.com`, search for an article, open it in the reader
   and a new tab, and check images and related links on desktop and phone.

The Astro site URL targets the custom domain with a root base path.
The default project URL under `/help-center/` is not an interchangeable preview:
using it instead requires a matching Astro base-path configuration. Do not
change DNS or claim the custom domain is live solely because a build passed.

---

**Solved it once? Help the next PAX find it.**

### Browser regression checks

After building, run `npx playwright install chromium` once, then `npm run test:e2e`. The tests start an isolated static preview on loopback port 8961 and stop it afterward; leave that port free. They cover related-article navigation, search excerpts and section jumps, and clearing search when selecting a topic.

## Optional article analytics

Tracking is off by default. The Pages build on `main` reads the repository
Actions variable `PUBLIC_GTM_ID` (a public Google Tag Manager container ID
starting with `GTM-`, **not** a GA4 measurement ID). Only the HTTPS production
origin loads the container. Preview articles are excluded.

Before enabling, confirm privacy and consent requirements with the site owner.
GTM can run third-party code and read the page, including search inputs. Leave
the variable unset until the container has been reviewed and any required
consent controls are in place.

1. In the Help Center container, configure the Google tag for the GA4 web
   stream with `send_page_view` set to boolean `false`. Disable enhanced
   measurement (including history and site search), user-provided data
   collection and any other automatic tracking. Do not fire a second page
   view on All Pages.
2. Create data layer variables for `page_location` and `page_referrer`. Map
   them to the same Google tag configuration fields and GA4 event parameters.
   Use a GA4 event tag named `page_view` with a Custom Event trigger matching
   `help_page_view`. The site supplies a clean URL and empty referrer; do
   not fall back to the browser URL or referrer. Initialize the Google tag
   with those values available before sending the event.
3. Verify with synthetic data in a controlled test environment. Inspect the
   outgoing GA requests, not just the data layer. Check for one view per
   page load or newly opened reader article, with no search text, query,
   fragment, original referrer or personal information. Automated tests
   block GTM and cannot verify the published container.
4. To enable, set the variable and rebuild and publish through the normal
   Pages process. To disable, remove the variable and rebuild and republish.
   After activation, verify two distinct article paths in GA4 Realtime.
5. In GA4's **Pages and screens** report, select the date range, choose
   **Page path and screen class**, exclude the homepage (`/`) and sort by
   **Views** descending. Reader opens and direct visits use the same path.
