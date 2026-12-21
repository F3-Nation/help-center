---
title: Custom dashboards and challenge trackers
description: Where to ask about data access for a regional dashboard or challenge tracker.
audience: Admin required
reviewStatus: Support routing based on supplied December 2026 discussion; access details require confirmation
topic: Regional administration
apps: [api]
---

## Start with the question you want to answer

Building a regional challenge tracker or website dashboard? Describe the result first—for example, counting eligible posts during a four-week challenge. Include the region, date range, qualifying event types, and the totals you want to display.

Ask your [Regional ITQ](../../pax/organization-and-itqs/) to help identify the right data source. An API and BigQuery are different access paths; the best choice depends on the query and the access available. Do not assume either contains every field you need.

## Ask about BigQuery access

The supplied support discussion identifies a service-account access request as a possible route for an app querying BigQuery. Ask in [#tech_general in the F3 Nation Slack workspace](https://f3nation.slack.com/archives/C504D9FRA), with your Regional ITQ involved, and request routing to the Nation ITQ or current data-access maintainer.

Explain what the app does, what data it needs, and whether its output will be public. Ask the maintainer to confirm the approved dataset, permissions, and authentication method before implementing the integration. This is a request for review, not a guarantee of access or an instruction to create credentials.

Do not post service-account keys, tokens, or private PAX records in Slack or put them in a public website. Public challenge results should use only data approved for that audience.

A suggested future tracker feature mentioned in a discussion is not an available feature until it is released and verified. This guide does not promise a built-in challenge tracker or prescribe unverified BigQuery setup steps.

For built-in re-engagement reporting instead, see [Kotter reports in the Regional Admin handbook](../slackbot-guide/#kotter-reports-who-receives-what).

## Show your region’s public schedule

To add a schedule without writing code, [build a live workout schedule widget](../schedule-widget/).

A website maintainer can use the public Calendar Home schedule endpoint to show upcoming workouts and Qs without an API key: `GET /v1/event-instance/calendar-home-schedule`. The request requires `regionOrgId`; optional filters include `aoOrgIds`, `startDate`, `eventTypeIds`, and `openQOnly`. Ask your Regional ITQ or website maintainer to confirm the region’s numeric ID and the current API contract before building the connection.

Anonymous requests return only eligible active, non-private workouts under active organizations, series, and locations. They do not provide personalized attendance: `userId` is ignored without a session, and internal `meta` is not returned. This read-only schedule API does not authorize attendance writes or expose private workouts. It is separate from [the attendance request-format change](../attendance-api-migration/).
