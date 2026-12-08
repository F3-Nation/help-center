---
title: Custom dashboards and challenge trackers
description: Where to ask about data access for a regional dashboard or challenge tracker.
audience: Admin required
reviewStatus: Support routing based on supplied December 2026 discussion; access details require confirmation
topic: Regional administration
---

## Start with the question you want to answer

Building a regional challenge tracker or website dashboard? Describe the result first—for example, counting eligible posts during a four-week challenge. Include the region, date range, qualifying event types, and the totals you want to display.

Ask your [regional ITQ](../../pax/organization-and-itqs/) to help identify the right data source. An API and BigQuery are different access paths; the best choice depends on the query and the access available. Do not assume either contains every field you need.

## Ask about BigQuery access

The supplied support discussion identifies a service-account access request as a possible route for an app querying BigQuery. Ask in [#tech_general in F3 Nation Slack](https://f3nation.slack.com/archives/C504D9FRA), with your regional ITQ involved, and request routing to the Nation ITQ or current data-access maintainer.

Explain what the app does, what data it needs, and whether its output will be public. Ask the maintainer to confirm the approved dataset, permissions, and authentication method before implementing the integration. This is a request for review, not a guarantee of access or an instruction to create credentials.

Do not post service-account keys, tokens, or private PAX records in Slack or put them in a public website. Public challenge results should use only data approved for that audience.

A suggested future tracker feature mentioned in a discussion is not an available feature until it is released and verified. This guide does not promise a built-in challenge tracker or prescribe unverified BigQuery setup steps.

For built-in re-engagement reporting instead, see [Kotter reports in the admin handbook](../slackbot-guide/#kotter-reports-who-receives-what).
