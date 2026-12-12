---
title: "Change a recurring workout’s day of the week"
description: "Move a beatdown to a different weekday using F3 Admin when Slack’s series settings do not offer that field."
audience: "Editor or admin required"
reviewStatus: "Draft; source checked 2026-12-08; authenticated production UI and schedule-change behavior need confirmation before publication"
topic: "Calendars and Qs"
---

Use **F3 Admin** to change the weekday of an existing recurring workout. The Slack app does not currently expose a weekday field when editing an existing series. If you want to **move a beatdown**, change its weekday in F3 Admin, then check the upcoming dates in the Slack calendar.

## Before you start

You need **Editor permission or higher for the workout’s AO** (Area of Operations), either directly or through region permissions. Being a Slack workspace admin alone does not grant this access.

If you do not have access, ask your region’s **ITQ or Nation App regional admin** for help.

This changes the recurring schedule, not just one workout date.

> **Warning: record the Q schedule before saving.** Changing the weekday can clear future Q assignments for the series. Before saving, record who has each upcoming Q slot and notify the affected PAX about the schedule change. After saving, check the new dates and coordinate reassigning those Q slots.

Coordinate with your region’s ITQ or Nation App regional admin if upcoming dates have HCs or preblasts. Do not assume those details will be preserved or moved to the new weekday.

## Steps

1. Open the [F3 Admin **Events** page](https://admin.f3nation.com/workouts).
2. Sign in with your email address and verification code.
3. Find the workout using search and the **Region** and **AO** filters. Check that you have the intended recurring workout.
4. Click the workout’s **row** to open **Edit Event**. Do **not** use the three-dot menu: that menu is for **Deactivate**, not editing the weekday.
5. Select the new **Day of Week**.
6. Confirm you have recorded the future Q schedule and notified affected PAX. Leave the other settings unchanged and click **Save Changes**.
7. Reopen the workout to confirm the weekday saved, then check the upcoming dates in [Slack’s calendar](../../pax/calendar-views/).

## Check the result

Confirm both the saved **Day of Week** in F3 Admin and the upcoming workout dates in Slack’s calendar. Check the selected region, AO, and calendar filters so you are looking at the same workout.

Check future Q assignments against the schedule you recorded and coordinate any needed reassignments with the affected PAX.

This guide does not confirm what happens to HCs, preblasts, or historical dates when the weekday changes. Ask your region’s ITQ or Nation App regional admin to help check any affected records; do not assume they are preserved or automatically moved.

## If it does not work

If you cannot open or save the workout, ask your region’s ITQ or Nation App regional admin to check your AO or region permissions. If the saved weekday and upcoming Slack dates do not match, report the workout, AO, old and new weekday, and the dates you checked.

For other series settings, see the [Slack administration handbook](../slackbot-guide/#recurring-schedule-editor). For help finding the right person, see [F3 organizations and ITQs](../../pax/organization-and-itqs/).
