---
title: "My Slack calendar is blank or missing workouts"
description: "Check the workspace, filters, and event details before changing records."
audience: "PAX"
reviewStatus: "Operations calendar incident summaries reviewed; current live behavior not tested"
topic: "Troubleshooting"
apps: [slackbot]
---

A quiet calendar does not always mean your workouts are gone. A workspace or filter mismatch is a good place to start.

## Start here

1. Make sure you are in the intended regional Slack workspace.
2. Open `/f3-calendar` and clear AO, event-type, open-Q, and only-my-events filters. Check the search start date if shown.
3. Look for one known workout and compare its date, time, and location with the regional schedule.
4. If only a generated calendar image is stale, compare it with the interactive calendar. They are separate outputs; an image can lag behind an edit.

<div class="annotated-screenshot">
<img src="/media/calendar-filters.png" alt="Illustrative calendar showing AO, event-type, date, and optional filters." />
<span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:45.4%;width:92.08%;height:4.75%"></span><span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:56.1%;width:92.08%;height:4.5%"></span><span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:66.5%;width:92.08%;height:4.5%"></span><span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:77.3%;width:37.3%;height:9.8%"></span>
</div>

*Calendar illustration: check AO, event-type, start-date, and Other options filters.*

<span id="ask-an-admin-to-check"></span>

## Ask a Regional Admin to check

A Regional Admin can confirm the recurring series is active, belongs to the right region, and has dates generated for the period you need. An AO record alone does not create a weekly schedule: the series supplies the recurring dates.

In F3 Admin, use the **Region filter** to list a region’s AOs. Typing a region name into an AO-name search can hide valid records.

If one date is missing, check that instance; if every date for a workout is missing, check its series. Keep the interactive calendar, calendar image, and F3 Map checks separate.

If the calendar hangs or remains empty, capture the time, region, affected date range, and filters used. Send those details to regional tech support.

Do not delete an AO or recreate a series as a first troubleshooting step. Older incidents used destructive repairs, but those are not a general-purpose fix.
