---
title: Create, edit, or reschedule a single AO event
description: "Create a one-off workout in Slack or F3 Admin, or reschedule an existing event in Slack."
audience: Editor or admin required
reviewStatus: Source-reviewed; live save not tested
topic: Calendars and Qs
apps: [slackbot, admin]
---

Use this guide for **one workout date**, not the [recurring schedule](../edit-recurring-event/).

- **Add a one-off workout:** create it [in Slack](#create-a-single-event) or [in F3 Admin](#create-a-single-event-in-f3-admin).
- **Reschedule a workout or change its end time:** [open Manage Single Events](#open-manage-single-events) in Slack, then [edit the original date](#reschedule-or-edit-one-workout).
- **Change just the start time or location:** [use F3 Admin or edit the preblast](../../pax/change-workout-start/). A Site Q, Regional Admin or the workout’s Q or Co-Q can use the preblast route. It keeps the original end time.
- **Cancel or restore one date:** [close or reopen the workout](../close-workout/).

## Before you start

- **Slack:** Regional Admin access is required.
- **F3 Admin:** creating an event instance requires Editor permission or higher for its AO, directly or through its parent organizations. A Site Q assignment alone does not grant these settings permissions.
- Confirm the AO and event date. Before adding a workout, check that it is not already scheduled.

For a repeating workout, use [Create a recurring AO event](../create-recurring-event/). For a one-off workout without access to these settings, see [Create a one-off event with a preblast or backblast](../../pax/track-preruns/).

## Open Manage Single Events

1. In any channel in your region's Slack workspace, type `/f3-nation-settings` and press **Send**.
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

## Create a single event in F3 Admin

Sign in to [F3 Admin Event instances](https://admin.f3nation.com/event-instances) and select **Add Event Instance**. This example is a Saturday workout on January 9, from 7 to 8 a.m.

<section class="visual-walkthrough" aria-label="F3 Admin · Create a one-off workout (desktop)">
<p class="walkthrough-label">F3 Admin · Create a one-off workout (desktop)</p>
<ol>
<li>
<div class="walkthrough-instruction">
<span class="walkthrough-number" aria-hidden="true">01</span>
<h3>Set the date and place</h3>
<p>Choose <strong>Region</strong> and <strong>AO</strong>, then enter <strong>Start date</strong> and the workout’s times. Choose <strong>Location</strong> and <strong>Event types</strong> as needed.</p>
</div>
<a href="/media/create-single-admin-details.png">
<span class="annotated-screenshot">
<img src="/media/create-single-admin-details.png" alt="Add Event Instance showing an example region, AO, date, time, location, and event type." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:34%;width:92%;height:39%"></span>
</span>
<span class="walkthrough-image-link">View the workout details</span>
</a>
</li>
<li>
<div class="walkthrough-instruction">
<span class="walkthrough-number" aria-hidden="true">02</span>
<h3>Keep it separate from a series</h3>
<p>Leave <strong>Series</strong> unselected and <strong>Series exception</strong> set to <strong>None</strong>. This workout won’t repeat.</p>
</div>
<a href="/media/create-single-admin-series.png">
<span class="annotated-screenshot">
<img src="/media/create-single-admin-series.png" alt="Optional Series left unselected and Series exception set to None." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:3%;width:92%;height:92%"></span>
</span>
<span class="walkthrough-image-link">View the series fields</span>
</a>
</li>
<li>
<div class="walkthrough-instruction">
<span class="walkthrough-number" aria-hidden="true">03</span>
<h3>Review and save</h3>
<p>Check <strong>Visibility</strong>, <strong>Status</strong> and <strong>Highlight</strong>. Add a <strong>Name</strong> and <strong>Description</strong> if useful, then select <strong>Save</strong>.</p>
</div>
<a href="/media/create-single-admin-save.png">
<span class="annotated-screenshot">
<img src="/media/create-single-admin-save.png" alt="Single-event visibility, status, highlight, example name, description, and Save." />
<span class="screenshot-highlight" aria-hidden="true" style="left:51%;top:88%;width:44%;height:8%"></span>
</span>
<span class="walkthrough-image-link">View the final fields and Save button</span>
</a>
</li>
</ol>
</section>

If you leave the name blank, it defaults to the AO name and event type. Check the saved date in **Event instances** and `/f3-calendar`.

<span id="other-fields-and-options"></span>

## Other fields and options in Slack

| Field or option | What it does |
| --- | --- |
| **Event Type** and **Event Tag** | Set the workout type and an optional tag. |
| **Make event private** | Hides the event from Maps and Region Pages. |
| **Exclude stats from PAX Vault** | Excludes its stats from PAX Vault. |
| **Do not send auto-preblasts** | Turns off automated preblasts for this event. |
| **Highlight on Special Events List** | Highlights the event in the calendar image channel, if enabled. |

When you change **Event Tag**, choose an active tag available nationwide, to the AO, or to its parent region. An event can keep a retired tag it already has. If you remove it, you can’t add it back while it’s retired.

## Close, reopen, or delete

- To cancel one date or restore a cancelled workout, use [Close or reopen an AO event](../close-workout/). Site Qs can use that calendar route too.
- **Delete** deactivates the event. Use **Close** for a cancellation instead.

To create a repeating workout, use [Create a recurring AO event](../create-recurring-event/).

For changes to the regular time, location, weekday, or other recurring settings, use [Edit a recurring AO event](../edit-recurring-event/).

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
