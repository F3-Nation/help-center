---
title: "Edit a recurring AO event"
description: "Set or clear an end date, change a workout’s time, location or weekday, or switch to every other week."
audience: "Editor or admin required"
reviewStatus: "Expanded source review 2026-12-15 UTC; no production schedule change performed"
topic: "Calendars and Qs"
apps: [admin, slackbot]
---

Edit a recurring event when a change should apply to its repeating workout schedule, rather than one date. Check the AO and series before saving. For a weather cancellation on one date, use [Close or reopen an AO event](../close-workout/).

> **You cannot change a recurring workout’s day of the week in the F3 Nation Slackbot.** Use [F3 Admin Events](https://admin.f3nation.com/workouts) to change the weekday. Slack can edit other series details, such as time and location.

## Before editing a series

F3 Admin requires **Editor permission or higher for the workout’s AO**, directly or through its parent organizations. Slack’s settings route requires a **Regional Admin**. Assigned Site Qs can close a single date through the calendar, but that does not automatically grant access to the series settings menu.

**Record upcoming Q commitments before changing the weekday, Start Date, or End Date.** These structural changes can rebuild future dates and clear future Q assignments. Coordinate with your regional helper about HCs, preblasts, and single-date exceptions before saving; do not assume they are preserved or moved.

## Choose the editing route

| Change | Route |
| --- | --- |
| Weekday or start date | F3 Admin **Events** |
| End date | [F3 Admin](#end-a-series-in-f3-admin) or [Slack](#set-or-clear-an-end-date-in-slack) if you see **Series duration** |
| Weekly to every other week | [End the weekly series and add its replacement in Slack](#change-a-weekly-event-to-every-other-week) |
| Regular time or location | F3 Admin **Events**, or Slack’s **Manage Series** editor |
| Series name, description, event type | F3 Admin **Events**, or Slack’s **Manage Series** editor |
| Auto-preblasts, PAX Vault exclusion, special-event highlighting | Slack’s **Manage Series** editor |
| Change just one date | [Follow the single-event editing guide](../manage-single-events/) |

## Change a weekly event to every other week

Neither F3 Admin nor the F3 Nation Slackbot lets you change **Interval** on an existing series. Keep the AO and location. End the weekly series, then have a Regional Admin create its replacement in Slack.

If you created the weekly series by mistake and don’t need any of its dates, ask your Regional Admin to deactivate the **series**, not the AO, instead of setting an end date.

**Before you end the series**, record upcoming Q assignments and check HCs, preblasts and one-date changes. Don’t assume they’ll move to the replacement series.

### End a series in F3 Admin

Choose the last day you want to keep. An end date of **December 31** includes the December 31 gathering. The series no longer appears on the F3 Map after that date. If you see **Series duration** in Slack, you can [end the series there instead](#set-or-clear-an-end-date-in-slack).

<section class="visual-walkthrough" aria-label="F3 Admin · End the weekly series">
<p class="walkthrough-label">F3 Admin · End the weekly series</p>
<ol>
<li>
<div class="walkthrough-instruction"><span class="walkthrough-number" aria-hidden="true">01</span><h3>Open the weekly event</h3><p>In <a href="https://admin.f3nation.com/workouts">F3 Admin Events</a>, search for the event and select its row, not the three-dot menu.</p></div>
<div><span class="annotated-screenshot"><img src="/media/series-list-desktop.png" alt="Thursday Study in the Events search results for The Landing." /><span class="screenshot-highlight" aria-hidden="true" style="left:3.5%;top:63%;width:12%;height:8%"></span></span><details><summary>Mobile view</summary><span class="annotated-screenshot"><img src="/media/series-list-mobile.png" alt="Thursday Study in the Events search results for The Landing." /><span class="screenshot-highlight" aria-hidden="true" style="left:8%;top:65%;width:34%;height:6%"></span></span></details><p class="walkthrough-image-link">View the matching event: <a href="/media/series-list-desktop.png">Desktop</a> · <a href="/media/series-list-mobile.png">Mobile</a></p></div>
</li>
<li>
<div class="walkthrough-instruction"><span class="walkthrough-number" aria-hidden="true">02</span><h3>Set the last weekly date</h3><p>In <strong>Edit Event</strong>, check <strong>Set an end date</strong>. Choose December 31, 2026, then select <strong>Save Changes</strong>.</p></div>
<div><span class="annotated-screenshot"><picture><source media="(max-width: 650px)" srcset="/media/series-edit-mobile.png" /><img src="/media/series-edit-desktop.png" alt="Edit Event for Thursday Study with Set an end date checked and December 31, 2026 selected." /></picture><span class="screenshot-highlight" aria-hidden="true" style="left:51.5%;top:46.3%;width:41%;height:6.2%"></span></span><p class="walkthrough-image-link">View the full Edit Event form: <a href="/media/series-edit-desktop.png">Desktop</a> · <a href="/media/series-edit-mobile.png">Mobile</a></p></div>
</li>
<li>
<div class="walkthrough-instruction"><span class="walkthrough-number" aria-hidden="true">03</span><h3>Confirm the date</h3><p>Check the date in <strong>End recurring workout?</strong> Select <strong>Confirm end date</strong> to save, or <strong>Keep editing</strong> to return without saving.</p></div>
<div>
<span class="annotated-screenshot"><picture><source media="(max-width: 650px)" srcset="/media/series-confirm-mobile.png" /><img src="/media/series-confirm-desktop.png" alt="End recurring workout? says the workout leaves the national map after December 31, 2026." /></picture></span>
<p class="walkthrough-image-link">View the confirmation: <a href="/media/series-confirm-desktop.png">Desktop</a> · <a href="/media/series-confirm-mobile.png">Mobile</a></p>
</div>
</li>
</ol>
</section>

If you see **End Date** without a checkbox, enter the date directly and save. Reopen the series to verify the saved date before adding a replacement.

**To keep the series going**, uncheck **Set an end date** and select **Save Changes**. Clearing a date or leaving a saved date unchanged doesn’t require confirmation. To discard your changes, select **Cancel**.

### Start the replacement in Slack

<section class="visual-walkthrough slack" aria-label="Slack · Start the replacement series (desktop)">
<p class="walkthrough-label">Slack · Start the replacement series (desktop)</p>
<ol>
<li>
<div class="walkthrough-instruction"><span class="walkthrough-number" aria-hidden="true">01</span><h3>Choose Add Series</h3><p>Run <code>/f3-nation-settings</code> → <strong>Manage Schedules &amp; Events</strong> → <strong>Manage Series</strong> → <strong>Add Series</strong>. Use the same AO and location.</p></div>
<div><span class="annotated-screenshot"><img src="/media/create-series-slack-menu.png" alt="Calendar Settings menu with Add Series above Edit or Deactivate Series." /><span class="screenshot-highlight" aria-hidden="true" style="left:50%;top:69%;width:46%;height:6%"></span></span><p>Choose the first menu item to set a new interval.</p></div>
</li>
<li>
<div class="walkthrough-instruction"><span class="walkthrough-number" aria-hidden="true">02</span><h3>Choose every other Thursday</h3><p>Set <strong>Start Date</strong> to the first Thursday you’ll meet. Select <strong>Thursday</strong>, set <strong>Interval</strong> to <strong>Every Other</strong> and choose <strong>Week</strong> under <strong>Series Frequency</strong>. Review the details and select <strong>Submit</strong>.</p></div>
<div>
<span class="annotated-screenshot">
<img src="/media/series-every-other.png" alt="Add a Series with January 7, 2027 as the start date, Thursday checked, Interval set to Every Other and Series Frequency set to Week." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:13.7%;width:90%;height:4%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:4.5%;top:35.5%;width:19%;height:2.5%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:54%;width:90%;height:18%"></span>
</span>
<a class="walkthrough-image-link" href="/media/series-every-other-full.png">View the full Add a Series form</a>
</div>
</li>
</ol>
</section>

See the [every other Thursday example](../create-recurring-event/#example-every-other-thursday) to check which weeks to expect. For a January 7, 2027 start, check `/f3-calendar` for one event on January 7, none on January 14 and one on January 21. Compare Q assignments with your notes and arrange any needed reassignments.

## Edit in F3 Admin

1. Sign in to [F3 Admin Events](https://admin.f3nation.com/workouts). Find the series by name, region or AO and select its row to open **Edit Event**.
2. Confirm the **Name** and **AO**. Change only the fields you need, such as **Location**, **Event Types**, **Start Time** or **End Time**.
3. Review any affected Q commitments and exceptions, select **Save Changes**, then reopen the record and check upcoming dates in Slack and your public listings.

[View the full Edit Event form on desktop](/media/series-edit-desktop.png) or [mobile](/media/series-edit-mobile.png).

## Edit a series in Slack

**Changing the day of the week? Use F3 Admin, not the Slackbot.** The Slack editor for an existing series has no weekday control.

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

Use **F3 Admin** to change the weekday or start date. To change the interval, frequency or week of the month, [replace the series](#change-a-weekly-event-to-every-other-week). Neither editor offers those controls on an existing series.

Review **Options** separately:

- **Make event private** hides the series from Maps and Region Pages; other tools may still have access to its data.
- **Exclude stats from PAX Vault** changes that product’s reporting; the data can still be queried in BigQuery or custom dashboards.
- **Do not send auto-preblasts** opts this series out of automated preblasts.
- **Highlight on Special Events List** highlights the series in the calendar image channel when enabled.

Save the intended change and inspect upcoming dates. Previously posted images and messages may still show the old schedule. Check tags before saving: the checked API-backed series editor cannot preload saved event tags, so an empty tag field is not proof the series never had one.

### Set or clear an end date in Slack

In **Edit a Series** or **Add a Series**, look for **Series duration**. If it’s missing when you edit, [use F3 Admin](#end-a-series-in-f3-admin).

1. Check **Set an end date**. Choose an **End Date** on or after the start date.
2. Under **Confirm end date**, check **End this series on the date above**. Slack labels this field optional, but a new or changed date requires confirmation. If you pick another date, confirm it again.
3. Select **Submit**. Reopen the series to verify the date. If someone else changed it first, reopen the series and check their change before trying again.

<div class="annotated-screenshot">
<img src="/media/series-end-slack.png" alt="Edit a Series with Set an end date checked, December 31, 2026 selected and End this series on the date above checked." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:20%;width:41%;height:10%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:61%;width:63%;height:10%"></span>
</div>

*The first checkbox shows the date picker. The second confirms the date you chose.* [View the full Edit a Series form (Slack desktop)](/media/series-end-slack-full.png).

To remove a saved end date, uncheck **Set an end date** and select **Submit**. Clearing the date picker alone won’t keep the series going.

## Change a recurring workout’s day of the week

To change workout day, change a workout’s weekday, or move a beatdown to a different day, use the following F3 Admin procedure.

### Before you start

You need **Editor permission or higher for the workout’s AO** (Area of Operations), either directly or through region permissions. Being a Slack workspace admin alone does not grant this access.

If you do not have access, ask your **Regional ITQ or Regional Admin** for help.

This changes the recurring schedule, not just one workout date.

> **Warning: record the Q schedule before saving.** Changing the weekday can clear future Q assignments for the series. Before saving, record who has each upcoming Q slot and notify the affected PAX about the schedule change. After saving, check the new dates and coordinate reassigning those Q slots.

Coordinate with your Regional ITQ or Regional Admin if upcoming dates have HCs or preblasts. Do not assume those details will be preserved or moved to the new weekday.

### Steps

1. Open the [F3 Admin **Events** page](https://admin.f3nation.com/workouts).
2. Sign in if prompted.
3. Find the workout using search and the **Region** and **AO** filters. Check that you have the intended recurring workout.
4. Click the workout’s **row** to open **Edit Event**. Do **not** use the three-dot menu: that menu is for **Deactivate**, not editing the weekday.
5. Select the new **Day of Week**.

<a class="annotated-screenshot web-form" href="/media/series-edit-desktop.png">
<picture><source media="(max-width: 650px)" srcset="/media/series-edit-mobile.png" /><img src="/media/series-edit-desktop.png" alt="Edit Event for Thursday Study with Day of Week set to Thursday." /></picture>
<span class="screenshot-highlight" aria-hidden="true" style="left:6%;top:30.8%;width:42%;height:5.7%"></span>
</a>

*Choose the new weekday under Day of Week. Leave the times and dates unchanged unless you intend to change them too.*

6. Confirm you have recorded the future Q schedule and notified affected PAX, then select **Save Changes**.
7. Reopen the workout to confirm the weekday saved, then check the upcoming dates in [Slack’s calendar](../../pax/calendar-views/).

### Check the result

Confirm both the saved **Day of Week** in F3 Admin and the upcoming workout dates in Slack’s calendar. Check the selected region, AO, and calendar filters so you are looking at the same workout.

Check future Q assignments against the schedule you recorded and coordinate any needed reassignments with the affected PAX.

This guide does not confirm what happens to HCs, preblasts, or historical dates when the weekday changes. Ask your Regional ITQ or Regional Admin to help check any affected records; do not assume they are preserved or automatically moved.

### If it does not work

If you cannot open or save the workout, ask your Regional ITQ or Regional Admin to check your AO or region permissions. If the saved weekday and upcoming Slack dates do not match, report the workout, AO, old and new weekday, and the dates you checked.

For other series settings, see the [Regional Admin handbook](../slackbot-guide/#recurring-schedule-editor).

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
