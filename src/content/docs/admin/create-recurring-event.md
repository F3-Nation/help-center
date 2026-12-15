---
title: Create a recurring AO event
description: "Add a repeating workout in Slack or F3 Admin, with weekly and monthly schedule examples."
audience: Editor or admin required
reviewStatus: "Source-reviewed 2026-12-15; live creation not tested"
topic: Calendars and Qs
apps: [slackbot, admin]
---

Create a recurring event **series** for a workout that repeats, such as a weekly Tuesday beatdown. For just one date, [create a single event](../manage-single-events/#create-a-single-event) instead. PAX can also [create a one-off event with a preblast or backblast](../../pax/track-preruns/).

## Before you start

- **Slack:** you need regional F3 Nation App admin access.
- **F3 Admin:** you need Editor permission or higher for the workout’s AO, directly or through its parent organizations. A Site Q assignment or Slack workspace admin role alone does not grant these permissions.
- Have the AO, meeting location, event type, and schedule ready.
- Check the existing calendar so you do not add a second copy of a workout already scheduled.

## Choose Slack or the web

| What you want to create | Where to start |
| --- | --- |
| A regular weekly workout | F3 Admin **Events** → **Add Event**, or Slack **Manage Series** → **Add Series** |
| Every-other-week or monthly workouts | Slack **Manage Series** → **Add Series**, which exposes interval and monthly pattern controls |
| Just one workout date | [Create a single event](../manage-single-events/#create-a-single-event), not a recurring series |

## Create a weekly event in F3 Admin

1. Open [F3 Admin Events](https://admin.f3nation.com/workouts) and sign in. Select **Add Event**.
2. Enter **Name**, choose **Region** and **AO**, and choose the meeting **Location**.

<div class="annotated-screenshot">
<img src="/media/create-series-admin-details.png" alt="Add Event form with an example workout name, region, AO, and location." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:45%;width:92%;height:50%"></span>
</div>

*Choose the region, AO, and meeting place for the new workout.*

3. Choose **Day of Week** and **Event Types**. Enter **Start Time**, **End Time**, and **Start Date**. Use **End Date** if the schedule should stop on a particular date.

<div class="annotated-screenshot">
<img src="/media/create-series-admin-schedule.png" alt="Weekly event fields showing Tuesday, Run, 5:30 to 6:15 AM, and a January 5 start date." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:2%;width:92%;height:94%"></span>
</div>

*Example: a Tuesday run, 5:30–6:15 AM, starting January 5.*

4. Review **Visibility**, **Status**, and **Description**. Use **Public** and **Active** for an ordinary public workout. The web form does not offer Slack’s interval or monthly pattern controls.
5. Select **Save Changes**—that is the button label even when adding a new event.

<div class="annotated-screenshot">
<img src="/media/create-series-admin-save.png" alt="Visibility, status, description, and Save Changes at the bottom of Add Event." />
<span class="screenshot-highlight" aria-hidden="true" style="left:51%;top:81%;width:44%;height:11%"></span>
</div>

*Review the details, then save the new recurring event.*

6. Find the saved event in **Events**, then check its upcoming dates in **Event instances** or `/f3-calendar`.

<span id="add-the-recurring-schedule"></span>

## Create a recurring event in Slack

1. In your region’s Slack workspace, type `/f3-nation-settings` and press send.
2. Under **Calendar Management**, select **Manage Schedules & Events**.
3. Open **Manage Series** and select **Add Series**.

<div class="annotated-screenshot">
<img src="/media/create-series-slack-menu.png" alt="Calendar Settings with Manage Series and its Add Series menu option." />
<span class="screenshot-highlight" aria-hidden="true" style="left:50%;top:65%;width:47%;height:12%"></span>
</div>

*Open the menu beside Manage Series and choose Add Series.*

4. In **Add a Series**, choose **AO**, **Default Location**, and **Default Event Type**. Choose **Default Event Tag** if needed.
5. Set **Start Date**, **Start Time**, and **End Time**. Use **End Date** for a temporary schedule; leave it blank for an ongoing workout.

<div class="annotated-screenshot">
<img src="/media/create-series-slack-details.png" alt="Add a Series fields for AO, location, type, dates, and start and end times." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:12%;width:92%;height:74%"></span>
</div>

*Choose the workout details and the dates when the schedule applies.*

6. Set the repeating pattern:
   - **Day(s) of the Week:** select the workout days.
   - **Interval:** choose how often it repeats.
   - **Series Frequency:** choose **Week** or **Month**.
   - **Which week of the month?** applies only to monthly schedules; **Last** means the last occurrence of the selected weekday.
7. Enter **Series Name** and **Description** if needed. A blank name defaults to the AO name plus event type.
8. Review **Options** using the [handbook’s recurring schedule reference](../slackbot-guide/#recurring-schedule-editor), then select **Submit**.

### Example: every Tuesday

Choose **Tuesday**, **Every** under **Interval**, and **Week** under **Series Frequency**. The monthly week choice does not apply. Use **Every Other** instead of **Every** for an every-other-week workout.

<div class="annotated-screenshot">
<img src="/media/create-series-slack-weekly.png" alt="Tuesday selected with Every and Week for a weekly schedule." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:48%;width:92%;height:22%"></span>
</div>

*Every Tuesday: Tuesday + Every + Week.*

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

To change the schedule later, use [Edit a recurring AO event](../change-workout-weekday/). To move just one date, use [Create, edit, or reschedule a single AO event](../manage-single-events/).

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
