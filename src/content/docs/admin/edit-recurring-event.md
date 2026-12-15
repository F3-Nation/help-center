---
title: "Edit a recurring AO event"
description: "Change a recurring workout’s time, location, weekday, and other series settings."
audience: "Editor or admin required"
reviewStatus: "Expanded source review 2026-12-15 UTC; no production schedule change performed"
topic: "Calendars and Qs"
apps: [admin, slackbot]
---

Edit a recurring event when a change should apply to its repeating workout schedule, rather than one date. Check the AO and series before saving. For a weather cancellation on one date, use [Close or Reopen an AO Event](../close-workout/).

> **You cannot change a recurring workout’s day of the week in the Slackbot app.** Use [F3 Admin Events](https://admin.f3nation.com/workouts) to change the weekday. Slack can edit other series details, such as time and location.

## Before editing a series

F3 Admin requires **Editor permission or higher for the workout’s AO**, directly or through its parent organizations. Slack’s settings route requires a **regional Nation App admin**. Assigned Site Qs can close a single date through the calendar, but that does not automatically grant access to the series settings menu.

**Record upcoming Q commitments before changing the weekday, Start Date, or End Date.** These structural changes can rebuild future dates and clear future Q assignments. Coordinate with your regional helper about HCs, preblasts, and single-date exceptions before saving; do not assume they are preserved or moved.

## Choose the editing route

| Change | Route |
| --- | --- |
| Regular weekday, start/end date | F3 Admin **Events** |
| Regular time or location | F3 Admin **Events**, or Slack’s **Manage Series** editor |
| Series name, description, event type | F3 Admin **Events**, or Slack’s **Manage Series** editor |
| Auto-preblasts, PAX Vault exclusion, special-event highlighting | Slack’s **Manage Series** editor |
| Change just one date | [Follow the single-event editing guide](../manage-single-events/) |

## Edit in F3 Admin

1. Open [F3 Admin Events](https://admin.f3nation.com/workouts) and sign in.
2. Find the recurring workout using search and the **Region** and **AO** filters.
3. Click its row to open **Edit Event**. The three-dot **Deactivate** action is not the edit form.
4. Review the fields you intend to change: **Name**, **AO**, **Location**, **Day of Week**, **Event Types**, **Start Time**, **End Time**, **Start Date**, **End Date**, and **Description**. Leave unrelated fields alone.

<div class="annotated-screenshot">
<img src="/media/create-series-admin-schedule.png" alt="Schedule fields showing Day of Week, Event Types, start and end times, and schedule dates." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:2%;width:92%;height:94%"></span>
</div>

*The schedule fields are shared with event creation. Change only the fields needed for your recurring workout.*

5. Review the upcoming Q commitments and any single-date exceptions with your regional helper before saving a schedule change.
6. Select **Save Changes**, reopen the record, and check upcoming dates in Slack and your public listings.

<div class="annotated-screenshot">
<img src="/media/create-series-admin-save.png" alt="Visibility, status, description, and the Save Changes button." />
<span class="screenshot-highlight" aria-hidden="true" style="left:51%;top:81%;width:44%;height:11%"></span>
</div>

*Review the details before selecting Save Changes.*

## Edit a series in Slack

**Changing the day of the week? Use F3 Admin, not Slackbot.** The Slack editor for an existing series has no weekday control.

1. In Slack, send `/f3-nation-settings`.
2. Under **Calendar Management**, select **Manage Schedules & Events**.

<div class="annotated-screenshot">
<img src="/media/settings-doors.png" alt="Slack Settings with Manage Schedules & Events in the upper left." />
<span class="screenshot-highlight" aria-hidden="true" style="left:3%;top:24%;width:46%;height:11%"></span>
</div>

*Open Manage Schedules & Events to reach the calendar settings.*

3. Open the menu beside **Manage Series** and choose **Edit or Deactivate Series**.

<div class="annotated-screenshot">
<img src="/media/create-series-slack-menu.png" alt="Calendar Settings with the Manage Series menu open and Edit or Deactivate Series beneath Add Series." />
<span class="screenshot-highlight" aria-hidden="true" style="left:50%;top:74%;width:47%;height:10%"></span>
</div>

*Choose Edit or Deactivate Series—not Add Series—to change an existing workout.*

4. Select the intended series to edit. Available fields include **AO**, **Default Location**, **Default Event Type**, **Default Event Tag**, **Start Time**, **End Time**, **Series Name**, and **Description**.

The existing-series editor does not expose weekdays, frequency, interval, week-of-month, start date, or end date. For those changes, use F3 Admin or ask your regional helper.

Review **Options** separately:

- **Make event private** hides the series from Maps and Region Pages; other tools may still have access to its data.
- **Exclude stats from PAX Vault** changes that product’s reporting; the data can still be queried in BigQuery or custom dashboards.
- **Do not send auto-preblasts** opts this series out of automated preblasts.
- **Highlight on Special Events List** highlights the series in the calendar image channel when enabled.

Save the intended change and inspect upcoming dates. Previously posted images and messages may still show the old schedule. Check tags before saving: the checked API-backed series editor cannot preload saved event tags, so an empty tag field is not proof the series never had one.

## Change a recurring workout’s day of the week

To change workout day, change a workout’s weekday, or move a beatdown to a different day, use the following F3 Admin procedure.

### Before you start

You need **Editor permission or higher for the workout’s AO** (Area of Operations), either directly or through region permissions. Being a Slack workspace admin alone does not grant this access.

If you do not have access, ask your region’s **ITQ or Nation App regional admin** for help.

This changes the recurring schedule, not just one workout date.

> **Warning: record the Q schedule before saving.** Changing the weekday can clear future Q assignments for the series. Before saving, record who has each upcoming Q slot and notify the affected PAX about the schedule change. After saving, check the new dates and coordinate reassigning those Q slots.

Coordinate with your region’s ITQ or Nation App regional admin if upcoming dates have HCs or preblasts. Do not assume those details will be preserved or moved to the new weekday.

### Steps

1. Open the [F3 Admin **Events** page](https://admin.f3nation.com/workouts).
2. Sign in if prompted.
3. Find the workout using search and the **Region** and **AO** filters. Check that you have the intended recurring workout.
4. Click the workout’s **row** to open **Edit Event**. Do **not** use the three-dot menu: that menu is for **Deactivate**, not editing the weekday.
5. Select the new **Day of Week**.

<div class="annotated-screenshot">
<img src="/media/create-series-admin-schedule.png" alt="F3 Admin schedule fields with Day of Week set to Tuesday." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:12%;width:44%;height:18%"></span>
</div>

*Choose the new weekday in Day of Week—Tuesday in this example. Leave the times and schedule dates unchanged unless you intend to change them too.*

6. Confirm you have recorded the future Q schedule and notified affected PAX. Leave the other settings unchanged and click **Save Changes**.

<div class="annotated-screenshot">
<img src="/media/create-series-admin-save.png" alt="Bottom of the F3 Admin event form with Save Changes beside Cancel." />
<span class="screenshot-highlight" aria-hidden="true" style="left:51%;top:81%;width:44%;height:11%"></span>
</div>

*After recording upcoming Q assignments and reviewing the new weekday, select Save Changes.*

7. Reopen the workout to confirm the weekday saved, then check the upcoming dates in [Slack’s calendar](../../pax/calendar-views/).

### Check the result

Confirm both the saved **Day of Week** in F3 Admin and the upcoming workout dates in Slack’s calendar. Check the selected region, AO, and calendar filters so you are looking at the same workout.

Check future Q assignments against the schedule you recorded and coordinate any needed reassignments with the affected PAX.

This guide does not confirm what happens to HCs, preblasts, or historical dates when the weekday changes. Ask your region’s ITQ or Nation App regional admin to help check any affected records; do not assume they are preserved or automatically moved.

### If it does not work

If you cannot open or save the workout, ask your region’s ITQ or Nation App regional admin to check your AO or region permissions. If the saved weekday and upcoming Slack dates do not match, report the workout, AO, old and new weekday, and the dates you checked.

For other series settings, see the [Slack administration handbook](../slackbot-guide/#recurring-schedule-editor). For help finding the right person, see [F3 organizations and ITQs](../../pax/organization-and-itqs/).
