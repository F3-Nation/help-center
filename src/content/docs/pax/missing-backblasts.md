---
title: Find and manage missing backblasts
description: Site Qs and Regional Admins can check recent workouts, remind the right people, or dismiss an entry in Slack.
audience: Site Q or Regional Admin
reviewStatus: Source-reviewed draft; live reminders and saves not tested
topic: Backblasts
apps: [slackbot]
---

A Site Q or Regional Admin can use **Missing Backblasts** to find workouts without a recorded PAX count. If you just need to [submit your own backblast](../backblast/), you don’t need this list.

## Find the workout

1. Send `/backblast` in your region’s Slack workspace.
2. Select **Missing Backblasts** below the options for your own workouts.

<div class="annotated-screenshot">
<img src="/media/select-missing-backblasts.png" alt="Select Backblast with Missing Backblasts below New Unscheduled Event." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:67%;width:44%;height:8%"></span>
</div>

*Choose Missing Backblasts rather than creating an unscheduled event.*

3. Use **Filter by AO** to narrow the list. Check the date, AO, workout type, Q, and Site Q before opening the row’s **…** menu.

<div class="annotated-screenshot">
<img src="/media/missing-backblasts-menu.png" alt="Missing Backblasts with the AO filter and an open menu for the December 12 workout." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:34%;width:90%;height:7%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:90%;top:48%;width:5%;height:6%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:48%;top:58%;width:47%;height:27%"></span>
</div>

*Check the Q and Site Q on the row before choosing a reminder.*

The list looks back 60 days, includes today, and shows older dates first. Results are limited, so filter by AO if a recent workout is missing. Closed, inactive, and previously dismissed workouts don’t appear.

## Choose what to do

| Action | What happens |
| --- | --- |
| **Edit Backblast** | Opens the existing workout so you can [record attendance and submit the backblast](../backblast/). Don’t create a second event. |
| **Notify Q** | Sends a Slack reminder to the planned Q and Co-Qs with matching Slack accounts in this workspace. |
| **Notify Site Q** | Sends a reminder to the AO’s Site Qs with matching Slack accounts. |
| **Remove from List** | Dismisses the workout from the region’s list for everyone. It doesn’t delete the workout or give anyone attendance credit. |

Notification options appear only when the app finds recipients. Check who is listed before choosing one. If someone closed the workout after you opened the list, the app skips the reminder.

Reopen **Missing Backblasts** with the same filter to check a correction or dismissal. A reminder alone doesn’t complete a backblast.

Still need help? [Find your Regional ITQ](../organization-and-itqs/#quick-start-find-someone-who-can-help).
