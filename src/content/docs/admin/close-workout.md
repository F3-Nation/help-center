---
title: "Close or Reopen an AO Event"
description: "Cancel one scheduled workout in Slack, explain the closure publicly, and check what changes."
audience: "Admin required"
reviewStatus: "Source-reviewed draft; Slack Builder capture; live closure not tested"
topic: "Calendars and Qs"
---

Use **Close Event** for a cancelled workout on one date. It marks that date closed; it does not retire the AO or end its repeating schedule. Use **Reopen Event** if that same workout will go ahead again.

## Before you start

Confirm the correct AO and date before closing the event.

In the home-region Slack calendar, closure controls are offered to regional Nation App admins and users assigned a **Site Q** position on an AO under that region. The Site Q assignment must exist in Nation records and your Slack identity must be linked to that profile. Merely using “Site Q” in your Slack display name, being the planned Q for that date, or being a Slack workspace admin is not the same assignment.

Assigned Site Qs can see these controls for events across their region. To close an event in another region, ask that region’s Site Q or admin.

If the option is missing, ask your regional ITQ or Nation App administrator to check your linked profile and Site Q or admin assignment. [Regional application access](../give-regional-access/) and leadership position assignments are separate records.

## Close one date from the Slack calendar

1. In your region’s Slack workspace, open the Nation App’s calendar by typing `/f3-calendar` and pressing **Send**.
2. Select the date and AO, and verify the workout’s time and place. Be particularly careful if similarly named workouts appear.
3. Open that workout’s action menu and choose **Close Event**.

<div class="annotated-screenshot">
<img src="/media/close-event-menu.png" alt="Calendar Home excerpt with an example workout’s three-dot menu open and Close Event available." />
<span class="screenshot-highlight" aria-hidden="true" style="left:86%;top:39%;width:9%;height:10%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:39%;top:78%;width:60%;height:11%"></span>
</div>

*Find the date and AO, open the workout’s three-dot menu, and choose Close Event.*

4. Enter a useful **Reason for Closing**. The field is optional. Use a short explanation suitable for the public Map. For example: “Icy conditions.” Leave out personal or private information.
5. Select **Close Event** to submit. **Cancel** leaves the form without submitting the closure.
6. Check the refreshed calendar for **Closed** on the intended date.
7. It's a good idea to communicate the closure using the Slack App (or other app) in the AO channel.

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
| Q assignments and attendance | The assigned Q, HCs, and existing attendance records are kept. |
| Existing posts and external copies | Previously posted messages, images, and downloaded calendar entries may still show the old information. Post the closure in the AO channel. |

## How the closure appears on public workout sites

On [map.f3nation.com](https://map.f3nation.com/), a closed occurrence has a **Closed** status. The workout’s details can list that date under **upcoming changes**, and dated status tags distinguish the closure from the regular weekly schedule. A closed selected date does not offer the calendar download. Check the date in the label: closing Saturday does not mean the AO is permanently closed.

On [f3near.me](https://f3near.me/), date-specific nearby results label the occurrence **Closed this day**. Workout details show the closed date in the changes list and use a **Closed** badge in upcoming dates instead of inviting visitors to attend at the usual time. The next-workout calculation skips closed occurrences, so a next-workout summary may point to a later open date rather than the cancelled date.

Refresh the site and check the affected date. Updates may appear at different times on each site. The closing reason may not be displayed.

## Reopen the same date

1. In your region’s Slack workspace, type `/f3-calendar` and press **Send**.
2. Select the date and AO, and find the closed workout.
3. Confirm that the workout is going ahead at the listed time and location.
4. Open its menu and select **Reopen Event**. This action does not use the closing-reason confirmation form.
5. Check that the date is no longer shown as **Closed**, and verify the Q, location, and time before announcing that it is back on.
6. Let the AO channel know the workout is back on. Previously skipped automated messages may not be sent again.

<div class="annotated-screenshot">
<img src="/media/reopen-event-menu.png" alt="Calendar Home excerpt showing the example workout marked Closed and its menu offering Reopen Event." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:56%;width:25%;height:11%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:39%;top:62%;width:60%;height:19%"></span>
</div>

*Open the same calendar and date, then choose Reopen Event from the closed workout’s menu.*

Reopening keeps the same event. Check its time, location, Q, and attendance details afterward.

## Use this process for one-off closures

Close or reopen an individual event when a change applies to just one date. To change a series of events—for example, its regular time, location, or weekday—use [Edit a recurring AO event](../change-workout-weekday/).
