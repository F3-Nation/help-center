---
title: Create a recurring AO event
description: "Create a weekly event in F3 Admin or use the F3 Nation Slackbot for every other week and monthly schedules."
audience: Editor or admin required
reviewStatus: "Source-reviewed 2026-12-15; live creation not tested"
topic: Calendars and Qs
apps: [slackbot, admin]
---

For **every other week** or a **monthly** schedule, use the F3 Nation Slackbot. For a weekly series, use either Slack or F3 Admin. For just one date, [create a single event](../manage-single-events/#create-a-single-event) instead. PAX can also [create a one-off event with a preblast or backblast](../../pax/track-preruns/).

## Before you start

- **Slack:** you need Regional Admin access.
- **F3 Admin:** you need Editor permission or higher for the workout’s AO, directly or through its parent organizations. A Site Q assignment or Slack workspace admin role alone does not grant these permissions.
- Have the AO, meeting location, event type, and schedule ready.
- Check the existing calendar so you do not add a second copy of a workout already scheduled.

<span id="choose-slack-or-the-web"></span>

## Choose Slack or F3 Admin

| Schedule | F3 Admin | Slackbot |
| --- | --- | --- |
| Every Thursday | Yes | Yes |
| Every other Thursday | No | Yes |
| Every three weeks | No | Yes |
| First or last Thursday of each month | No | Yes |

**Already have a weekly series?** [Change it to every other week](../edit-recurring-event/#change-a-weekly-event-to-every-other-week) without scheduling the same event twice.

## Create a weekly event in F3 Admin

Open [F3 Admin Events](https://admin.f3nation.com/workouts) and sign in. Use this form for **every** Thursday, not every other Thursday.

<section class="visual-walkthrough" aria-label="F3 Admin · Weekly event">
<p class="walkthrough-label">F3 Admin · Weekly event</p>
<ol>
<li>
<div class="walkthrough-instruction"><span class="walkthrough-number" aria-hidden="true">01</span><h3>Check for an existing series</h3><p>Search by name and check the filters. If the event isn’t already scheduled, select <strong>Add Event</strong>.</p></div>
<div><span class="annotated-screenshot"><img src="/media/series-new-desktop.png" alt="Events search for Thursday with no matches and Add Event at the top right." /><span class="screenshot-highlight" aria-hidden="true" style="left:87.7%;top:5%;width:10.3%;height:8%"></span></span><details><summary>Mobile view</summary><span class="annotated-screenshot"><img src="/media/series-new-mobile.png" alt="Events search for Thursday with no matches and Add Event at the top right." /><span class="screenshot-highlight" aria-hidden="true" style="left:69%;top:5%;width:27%;height:8%"></span></span></details><p class="walkthrough-image-link">View the Events search: <a href="/media/series-new-desktop.png">Desktop</a> · <a href="/media/series-new-mobile.png">Mobile</a></p></div>
</li>
<li>
<div class="walkthrough-instruction"><span class="walkthrough-number" aria-hidden="true">02</span><h3>Set the weekly schedule</h3><p>Enter the <strong>Name</strong>, <strong>Region</strong>, <strong>AO</strong> and <strong>Location</strong>. Choose <strong>Day of Week</strong> and <strong>Event Types</strong>, then set the times and <strong>Start Date</strong>. For an ongoing series, leave <strong>Set an end date</strong> unchecked.</p></div>
<div><span class="annotated-screenshot"><picture><source media="(max-width: 650px)" srcset="/media/series-add-mobile.png" /><img src="/media/series-add-desktop.png" alt="Add Event for Thursday Study at The Landing, starting January 7, 2027, from 6:30 to 7:30 PM." /></picture><span class="screenshot-highlight" aria-hidden="true" style="left:6%;top:34%;width:42%;height:7.5%"></span><span class="screenshot-highlight" aria-hidden="true" style="left:51.5%;top:53%;width:42%;height:3.5%"></span></span><p class="walkthrough-image-link">View the full Add Event form: <a href="/media/series-add-desktop.png">Desktop</a> · <a href="/media/series-add-mobile.png">Mobile</a></p></div>
</li>
</ol>
</section>

For a temporary series, check **Set an end date** and choose the last day to include. If you see only **End Date**, leave it blank for an ongoing series.

Review **Visibility**, **Status** and **Description**, then select **Save Changes**. If **End recurring workout?** appears, [check the date before confirming](../edit-recurring-event/#end-a-series-in-f3-admin). Check upcoming dates in **Event instances** or `/f3-calendar`.

<span id="add-the-recurring-schedule"></span>

## Create a recurring event in Slack

<section class="visual-walkthrough slack" aria-label="Slack · Open Add a Series">
<p class="walkthrough-label">Slack · Open Add a Series</p>
<ol>
<li>
<div class="walkthrough-instruction"><span class="walkthrough-number" aria-hidden="true">01</span><h3>Open calendar settings</h3><p>Send <code>/f3-nation-settings</code> in your region’s Slack workspace. Select <strong>Manage Schedules &amp; Events</strong>.</p></div>
<div><span class="annotated-screenshot"><img src="/media/settings-doors.png" alt="Slack Settings with Manage Schedules &amp; Events at the upper left." /><span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:26%;width:44%;height:8%"></span></span><p>Use the first button under Calendar Management.</p></div>
</li>
<li>
<div class="walkthrough-instruction"><span class="walkthrough-number" aria-hidden="true">02</span><h3>Start a new series</h3><p>Open the menu beside <strong>Manage Series</strong> and choose <strong>Add Series</strong>.</p></div>
<div><span class="annotated-screenshot"><img src="/media/create-series-slack-menu.png" alt="Calendar Settings with Add Series above Edit or Deactivate Series." /><span class="screenshot-highlight" aria-hidden="true" style="left:50%;top:69%;width:46%;height:6%"></span></span><p>Only <strong>Add Series</strong> lets you choose the interval.</p></div>
</li>
</ol>
</section>

### Set the series details

1. In **Add a Series**, choose **AO**, **Default Location**, and **Default Event Type**. Choose **Default Event Tag** if needed.
2. Set **Start Date**, **Start Time**, and **End Time**. Under **Series duration**, leave **Set an end date** unchecked for an ongoing series. For a temporary series, [choose and confirm the end date](../edit-recurring-event/#set-or-clear-an-end-date-in-slack). If you see only **End Date**, leave it blank for an ongoing series.

<div class="annotated-screenshot">
<img src="/media/create-series-slack-details.png" alt="Add a Series for The Landing with January 7 as the start date and Set an end date unchecked." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:60.5%;width:44%;height:6.5%"></span>
</div>

*Leave Set an end date unchecked to keep Thursday Study on the schedule.*

3. Set the repeating pattern:
   - **Day(s) of the Week:** select the workout days.
   - **Interval:** choose how often it repeats.
   - **Series Frequency:** choose **Week** or **Month**.
   - **Which week of the month?** applies only to monthly schedules; **Last** means the last occurrence of the selected weekday.
4. Enter **Series Name** and **Description** if needed. A blank name defaults to the AO name plus event type.
5. Review **Options** using the [handbook’s recurring schedule reference](../slackbot-guide/#recurring-schedule-editor), then select **Submit**.

### Example: every Tuesday

Choose **Tuesday**, **Every** under **Interval**, and **Week** under **Series Frequency**. The monthly week choice does not apply.

<div class="annotated-screenshot">
<img src="/media/create-series-slack-weekly.png" alt="Tuesday selected with Every and Week for a weekly schedule." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:48%;width:92%;height:22%"></span>
</div>

*Every Tuesday: Tuesday + Every + Week.*

### Example: every other Thursday

For a 3rd F gathering every two weeks, [open **Add Series** in Slack](#create-a-recurring-event-in-slack). Choose the first Thursday you plan to meet as the **Start Date**.

<div class="annotated-screenshot">
<img src="/media/series-every-other.png" alt="Add a Series with January 7, 2027 as the start date, Thursday checked, Interval set to Every Other and Series Frequency set to Week." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:13.7%;width:90%;height:4%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:4.5%;top:35.5%;width:19%;height:2.5%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:54%;width:90%;height:18%"></span>
</div>

[View the full Add a Series form (Slack desktop)](/media/series-every-other-full.png)

*For Thursday Study, choose **Thursday**, set **Interval** to **Every Other** and leave **Series Frequency** on **Week**. The monthly week setting doesn’t apply.*

With a January 7, 2027 start, check `/f3-calendar` for January 7 and 21, then February 4 and 18. Starting on January 14 instead puts the gathering on the opposite Thursdays.

### Example: the last Tuesday each month

Choose **Tuesday**, **Every**, **Month**, and **Last** under **Which week of the month?** This follows the last Tuesday, whether it is the fourth or fifth Tuesday that month.

<div class="annotated-screenshot">
<img src="/media/create-series-slack-monthly.png" alt="Tuesday selected with Every, Month, and Last for a monthly schedule." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:60%;width:92%;height:22%"></span>
</div>

*Last Tuesday each month: Tuesday + Every + Month + Last.*

### Name and posting options

Give the series a useful name and description. Review whether it should be private, excluded from PAX Vault stats, opted out of auto-preblasts, or highlighted on the special-events list. See the [handbook’s option explanations](../slackbot-guide/#recurring-schedule-editor) before changing them. Select **Submit** after reviewing the complete form.

<div class="annotated-screenshot">
<img src="/media/create-series-slack-options.png" alt="Series name, description, four independent options, and Submit." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:50%;width:92%;height:35%"></span>
</div>

*These options control different outputs; review each one before submitting.*


## Check the result

Open `/f3-calendar` and check upcoming workout dates, times, and locations. Check more than the first date to confirm the repeating pattern.

To change the schedule later, use [Edit a recurring AO event](../edit-recurring-event/). To move just one date, use [Create, edit, or reschedule a single AO event](../manage-single-events/).

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
