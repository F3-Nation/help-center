---
title: Create, edit, or reschedule a single AO event
description: "Use Slack’s Manage Single Events to add a workout, change its date or time, or move it to another location for one day."
audience: Admin required
reviewStatus: Source-reviewed; live save not tested
topic: Calendars and Qs
apps: [slackbot]
---

Use **Manage Single Events** to create an event, reschedule a workout, or edit one date. It does not change the recurring schedule.

## Before you start

- Regional F3 Nation App admin access is required. A Site Q assignment alone does not grant access to these settings.
- Confirm the AO and the original event date.

## Open Manage Single Events

1. In any channel in your region's Slack Workspace, type `/f3-nation-settings` and press send.
2. Under **Calendar Management**, select **Manage Schedules & Events**.
3. Open the menu beside **Manage Single Events**.

<div class="annotated-screenshot">
<img src="/media/manage-single-events-menu.png" alt="Calendar Settings showing the Manage Single Events menu with add and edit choices." />
<span class="screenshot-highlight" aria-hidden="true" style="left:85%;top:36%;width:10%;height:18%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:39%;top:73%;width:60%;height:20%"></span>
</div>

*Choose the edit option to change an existing workout.*

## Reschedule or edit one workout

1. Select **Edit or Deactivate Single Events**.
2. Use **AO Filter** to choose the AO and **Date Filter** to select the workout’s original date. The list starts from that date.
3. Find the workout, select **Edit** from its menu, and confirm **Yes, I'm sure**.

<div class="annotated-screenshot">
<img src="/media/manage-single-events-list.png" alt="Single-event list filtered to Example AO and December 19, with an Edit, Close, or Delete menu beside the workout." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:27%;width:90%;height:11%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:49%;width:90%;height:11%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:51%;top:63%;width:44%;height:9%"></span>
</div>

*Find the original date before editing it.*

4. Change the fields you need:
   - **Date:** move the workout to another day.
   - **Start Time** and **End Time:** change when it runs.
   - **Location:** move the workout to another meeting place.
5. Review the other fields and options, then select **Submit**. The edit form is titled **Add an Event**, even when editing an existing workout.
6. Open `/f3-calendar` and check the workout on its new date. Let the AO channel know about the change.

<div class="annotated-screenshot">
<img src="/media/manage-single-event-fields.png" alt="Location, Date, Start Time, and End Time fields, showing the workout moved to December 20 at Example Park from 7 to 8 AM." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:19%;width:90%;height:9%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:35%;width:90%;height:9%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:50%;width:90%;height:25%"></span>
</div>

*The location, date, and time fields for a one-day change.*

<span id="add-a-single-event"></span>

## Create a single event

1. Open **Manage Single Events** and select **Add Single Event**.
2. Choose the **AO**, **Location**, and **Event Type**.
3. Enter the **Date**, **Start Time**, and **End Time**. Add an **Event Name** or leave it blank to use the AO name and event type.
4. Review the options and select **Submit**.
5. Check the event in `/f3-calendar`.

## Other fields and options

| Field or option | What it does |
| --- | --- |
| **Event Type** and **Event Tag** | Set the workout type and an optional tag. |
| **Make event private** | Hides the event from Maps and Region Pages. |
| **Exclude stats from PAX Vault** | Excludes its stats from PAX Vault. |
| **Do not send auto-preblasts** | Turns off automated preblasts for this event. |
| **Highlight on Special Events List** | Highlights the event in the calendar image channel, if enabled. |

## Close, reopen, or delete

- To cancel one date or restore a cancelled workout, use [Close or Reopen an AO Event](../close-workout/). Site Qs can use that calendar route too.
- **Delete** deactivates the event. Use **Close** for a cancellation instead.

To create a repeating workout, use [Create a recurring AO event](../create-recurring-event/).

For changes to the regular time, location, weekday, or other recurring settings, use [Edit a recurring AO event](../change-workout-weekday/).

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
