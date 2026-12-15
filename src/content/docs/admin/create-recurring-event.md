---
title: Create a recurring AO event
description: "Add a repeating workout schedule in Slack, including its weekdays, time, and location."
audience: Admin required
reviewStatus: "Source-reviewed 2026-12-15; live creation not tested"
topic: Calendars and Qs
apps: [slackbot]
---

Create a recurring event **series** for a workout that repeats, such as a weekly Tuesday beatdown. For just one date, [create a single event](../manage-single-events/#create-a-single-event) instead. PAX can also [create a one-off event with a preblast or backblast](../../pax/track-preruns/).

## Before you start

- You need regional F3 Nation App admin access in Slack; a Site Q assignment alone does not grant this access.
- Have the AO, meeting location, event type, and schedule ready.
- Check the existing calendar so you do not add a second copy of a workout already scheduled.

## Add the recurring schedule

1. In your region’s Slack workspace, type `/f3-nation-settings` and press send.
2. Under **Calendar Management**, select **Manage Schedules & Events**.
3. Open **Manage Series** and select **Add Series**.
4. In **Add a Series**, choose **AO**, **Default Location**, and **Default Event Type**. Choose **Default Event Tag** if needed.
5. Set **Start Date**, **Start Time**, and **End Time**. Use **End Date** for a temporary schedule; leave it blank for an ongoing workout.
6. Set the repeating pattern:
   - **Day(s) of the Week:** select the workout days.
   - **Interval:** choose how often it repeats.
   - **Series Frequency:** choose **Week** or **Month**.
   - **Which week of the month?** applies only to monthly schedules; **Last** means the last occurrence of the selected weekday.
7. Enter **Series Name** and **Description** if needed. A blank name defaults to the AO name plus event type.
8. Review **Options** using the [handbook’s recurring schedule reference](../slackbot-guide/#recurring-schedule-editor), then select **Submit**.

For a workout every Tuesday, select Tuesday, interval **1**, and **Week**. The monthly week choice does not apply to that weekly schedule.

## Check the result

Open `/f3-calendar` and check upcoming workout dates, times, and locations. Check more than the first date to confirm the repeating pattern.

To change the schedule later, use [Edit a recurring AO event](../change-workout-weekday/). To move just one date, use [Create, edit, or reschedule a single AO event](../manage-single-events/).

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
