---
title: "My Slack calendar is blank or missing workouts"
description: "Check the workspace, filters, and event details before changing records."
audience: "PAX"
reviewStatus: "Operations calendar incident summaries reviewed; current live behavior not tested"
topic: "Troubleshooting"
apps: [slackbot]
---

Start by checking your workspace, filters, and search date. A saved filter can hide workouts that are still on the calendar.

## Start here

1. In your region’s Slack workspace, type `/f3-calendar` and press **Send**.
2. Expand **Show filters** if the filters are hidden.
3. Clear the AO or location selection and **Filter Event Types**. Turn off **Show only open Q slots**, **Show only my events**, and **Special events only**.
4. Set **Start Search Date** to the date you want to check, then look for a known workout.
5. If the workout appears here but not in an image, use the [calendar-image checks](../changes-not-showing/#an-event-is-missing-from-a-slack-calendar-image).

<div class="annotated-screenshot">
<img src="/media/calendar-filters.png" alt="Illustrative calendar showing AO, event-type, date, and optional filters." />
<span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:45.4%;width:92.08%;height:4.75%"></span><span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:56.1%;width:92.08%;height:4.5%"></span><span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:66.5%;width:92.08%;height:4.5%"></span><span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:77.3%;width:37.3%;height:9.8%"></span>
</div>

*Calendar illustration: check AO, event-type, start-date, and Other options filters.*

<span id="ask-an-admin-to-check"></span>

## Ask your Regional ITQ

Your Regional ITQ can help check:

- **One missing date:** the individual event and its date.
- **Every date missing:** the recurring series, its active status, region, and generated dates. An AO record alone does not create a weekly schedule.
- **Records hidden in F3 Admin:** use the **Region filter** to find the region’s AOs, rather than entering the region in an AO-name search.

Share the region, affected dates, filters used, and when the problem occurred. Include any error message if the calendar hangs or will not open.

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
