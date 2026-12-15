---
title: "Close or reopen one workout date"
description: "Cancel one scheduled workout in Slack, explain the closure publicly, and check what changes."
audience: "Admin required"
reviewStatus: "Source-reviewed draft; Slack Builder capture; live closure not tested"
topic: "Calendars and Qs"
---

Use **Close Event** for a cancelled workout on one date. It marks that date closed; it does not retire the AO or end its repeating schedule. Use **Reopen Event** if that same workout will go ahead again.

## Before you start

Confirm the cancellation with the people responsible for the workout and check the exact AO and date. Having a control available is not a substitute for your region’s decision about whether the workout should run.

In the home-region Slack calendar, closure controls are offered to regional Nation App admins and users assigned a **Site Q** position on an AO under that region. The Site Q assignment must exist in Nation records and your Slack identity must be linked to that profile. Merely using “Site Q” in your Slack display name, being the planned Q for that date, or being a Slack workspace admin is not the same assignment.

The checked Slack calendar uses regional Site Q membership when offering these controls, rather than limiting the menu to the Site Q’s own AO. Act only within your actual responsibility. A nearby-region calendar does not offer these regional administration actions; ask that region’s helper instead.

If the option is missing, ask your regional ITQ or Nation App administrator to check your identity and assignment. Do not request broad access simply to make a button appear. [Regional application access](../give-regional-access/) and leadership position assignments are separate records.

## Close one date from the Slack calendar

1. In your region’s Slack workspace, open the Nation App’s calendar using `/f3`.
2. Select the date and AO, and verify the workout’s time and place. Be particularly careful if similarly named workouts appear.
3. Open that workout’s action menu and choose **Close Event**.
4. Enter a useful **Reason for Closing**. The field is optional, but treat its text as public-facing: the form says it will be shown to Map users. For example: “Closed today because of icy conditions. Check regional updates before travelling.” Keep personal details, private conversations, and internal operational notes out of it.
5. Select **Close Event** to submit. **Cancel** leaves the form without submitting the closure.
6. Check the refreshed calendar for **Closed** on the intended date. Check a different upcoming date to confirm you did not intend a wider schedule change.
7. Communicate the cancellation through your region’s usual channels, especially to the assigned Q and PAX who planned to attend. Verify the public Map view too; an old screen or previously posted image is not proof of the current saved state.

<div class="annotated-screenshot">
<img src="/media/close-event-reason.png" alt="Close Event form with an optional Reason for Closing, public-facing information hint, Cancel, and Close Event buttons." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4%;top:30%;width:92%;height:34%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:69%;top:76%;width:26%;height:18%"></span>
</div>

*Write a useful public explanation, then select Close Event to submit the closure.*

## What changes, and what does not?

| Area | Effect of closing one date |
| --- | --- |
| Event record | The individual date is marked closed. The closing reason is recorded with that date. The event is not deleted. |
| Recurring schedule and AO | This action does not end the repeating schedule, deactivate the AO, or move the venue. |
| Slack calendar | The date displays **Closed** instead of the usual Q/HC details. Authorized home-region users receive **Reopen Event** rather than ordinary open-event actions. |
| Public explanation | Treat the closing reason as public-facing Map information. Check the public view after the change. |
| Automated preblast sender | Closed events are skipped when the scheduled sender evaluates them. Closing cannot unsend a message already delivered. |
| Preblast reminders | Closed dates are excluded from the reminder query. A reminder already sent is not recalled. |
| Q lineups and calendar images | Their generators label closed dates **CLOSED**. This does not mean every existing posted message or image changes immediately. |
| Missing Backblasts | Closed workouts are excluded. A stale **Notify Q** action checks again and skips a now-closed workout. |
| Q assignments and attendance | Closing is not a Q step-down or an attendance-deletion action. Do not assume assignments, HCs, or existing history have been erased. |
| Existing posts and external copies | Do not rely on a universal cancellation announcement, immediate message edit, or recalled calendar download. Communicate and check the surfaces your region uses. |

Different entry points have different update paths. In particular, do not assume submitting the closing-reason form edits an existing preblast; another calendar action may use a different update path. See [Missing data and delayed updates](../../troubleshooting/changes-not-showing/) for saved records versus older messages and images.

## Reopen the same date

1. Open the home-region calendar and find the closed date.
2. Confirm with local leadership that the workout is going ahead, including its time and location.
3. Open its menu and select **Reopen Event**. This action does not use the closing-reason confirmation form.
4. Check that the date is no longer shown as **Closed**, and verify the Q, location, and time before announcing that it is back on.
5. Tell the same audience that received the cancellation. Do not assume a reopening notification reaches everyone or that a skipped scheduled message will be sent retroactively.

Reopening changes the closed state; it is not a new workout or a replacement attendance record. Check the resulting event rather than assuming a prior reason or other edited details have been reset.

## Ending a workout permanently is a different task

Do not close one date expecting every future workout to disappear. Ask the regional administrator to review the recurring definition, future dates, Q commitments, and public listings before retiring a regular workout. Do not deactivate an entire AO or shared location to remove just one schedule.

For a different regular weekday, use [Change a recurring workout’s day of the week](../change-workout-weekday/), including its warning about future Q assignments. For a single-date location change rather than cancellation, use the individual date’s location controls and [check the meeting details](../../pax/check-ao-details/).
