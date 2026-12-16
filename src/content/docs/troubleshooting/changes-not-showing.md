---
title: "Missing data and delayed updates across F3 tools"
description: "Tell a saved change from an old screen, a posted message, or a scheduled update."
audience: "PAX"
reviewStatus: "Source-reviewed draft; production UI and deployment timing not fully verified"
topic: "Troubleshooting"
apps: [slackbot, me]
---

Saving a change does not necessarily redraw every place that displays it. Start by identifying **what you changed** and **where you’re looking**.

## Quick check

1. Confirm the save succeeded. Reopen the editor and inspect the saved value.
2. Confirm the same account, workspace, region, AO, and workout date.
3. Close and reopen the calendar or settings window. Reload a web page if that is where you’re checking.
4. Compare the interactive record with any older Slack post or calendar image.
5. If the saved value is wrong, investigate the save or permissions. If it is right but another view is old, investigate that view’s update path.

## An event is missing from a Slack calendar image

An event can exist in the system and still be intentionally absent from a generated image. **Events tagged Off-The-Books are excluded from generated Slack calendar images.** A forced refresh does not bypass that filter. The Off-The-Books tag does not itself hide the event from the interactive Slack calendar list. Do not confuse it with **Make event private**: see [Private vs. Off-The-Books](../../admin/slackbot-guide/#private-vs-off-the-books).

1. Confirm the event, AO, region, workout date, and the calendar week shown in the image. Make sure you are viewing the intended region and week.
2. Read the image’s **Last updated** timestamp and its time-zone label. The current generator labels it **CST**; do not assume it is your device’s local time.
3. Ask an Editor or Admin with access to the event to inspect its **Event Tag**. Check for **Off-The-Books** before assuming the image is stale.
4. If that tag is correctly applied, its absence from the image is expected—even when the image is fresh. Leave the tag in place.
5. If the tag is accidental and the event should appear, ask the Editor or Admin to correct it using the [handbook guidance](../../admin/slackbot-guide/#off-the-books-and-calendar-images), then allow the next applicable refresh to process.
6. If the event is eligible but still missing, compare the image timestamp with the change time and escalate with the event details and image timestamp, including its time zone.

The production refresh job is scheduled **hourly, on the hour**. Processing takes additional time. This is not an immediate update or a strict one-hour maximum: an eligible change may wait for a later successful refresh if processing is delayed or a region fails.

A successful overall job status does not establish that every region refreshed successfully. A region-level posting or settings-update log also does not establish that every expected event was included. Support should check event eligibility as well as refresh execution; PAX do not need to collect raw logs.

**Example:** A synthetic “Sunrise Loop” workout at “Example AO” is visible in its event editor but absent from the correct week’s image. The image timestamp is recent. If the event has Off-The-Books applied intentionally, this is filtering—not a refresh failure.

When escalating through [tech help](../get-help/), include the region, AO, event name, workout date/time, displayed week, selected tag, when the change was saved, and the image’s Last updated timestamp/time zone. Keep private information and raw logs out of the report.

The missing-image checks concern generated Slack calendar images. The linked comparison separately explains the inspected interactive-calendar behavior; do not infer effects on notifications, attendance, or reports.

## Update frequencies at a glance

Use this table to answer “How often does this update?” A **scheduled check** is not a promise that every item changes on every run. Saving a record, refreshing a screen, and regenerating an image are different steps.

| What you changed or are viewing | Update frequency or trigger | What to do next |
| --- | --- | --- |
| **Slack calendar images** | Production refresh scheduled **hourly, on the hour**, plus processing time. Not a strict one-hour maximum. | Check the image’s **Last updated** time and week. Off-The-Books events remain excluded even after refresh. Optional [reposting of changed images](../../admin/slackbot-guide/#repost-changed-calendar-images) is separate from image generation and is limited to at most once an hour. See [missing-image checks](#an-event-is-missing-from-a-slack-calendar-image). |
| **Interactive Slack calendar filters / saved view** | Applied through calendar interactions, not the calendar-image schedule. | Reopen the calendar and inspect AO, region, date, and status filters. |
| **HC or Q assignment** | Saved event/attendance changes; the interactive view and generated image have separate update paths. No fixed display delay verified. | Reopen the exact event first; allow image generation separately. |
| **Workout time, location, or recurring schedule** | Saved event or series changes; downstream displays may update separately. No single cross-tool interval verified. | Reopen the affected date. Confirm you edited the intended instance or series. |
| **F3 Nation profile name, home region, photo, or user settings** | Save-driven record changes; an already-open view or cached display may remain old. No universal propagation interval verified. | Reopen **User Settings** in Slack or check F3 Me to confirm the save. Do not assume a Slack display name or old post is the same field. |
| **Slack member/profile synchronization** | Included in the hourly runner; successful processing and identity linking are required. | Check the correct workspace and linked F3 Nation profile. Waiting does not fix duplicate or incorrectly linked accounts. |
| **F3 Nation Slackbot regional settings used by cached views** | The hourly runner attempts a settings-cache update notification after its tasks. This is not a guaranteed per-setting refresh deadline. | Confirm the saved value, reopen the relevant view, and check the next applicable action. |
| **PAX Vault statistics / attendance totals** | **Production refresh interval not yet verified.** Do not assume the Slack calendar-image schedule applies. | Check saved attendance, PAX identity, workout date, and report filters. Follow the [missing-stats checklist](../missing-stats/). Reloading the page does not prove upstream data refreshed. |
| **Saved backblast / attendance corrections** | Save-driven source changes; downstream statistics may use a separate pipeline. No universal reporting delay verified. | Check the backblast and attendee identity before creating another record. |
| **A preblast scheduled for later** | Regional configured day-before send time—not a fixed wait after saving. | Check scheduled versus **Send Now** and the regional send setting. |
| **Generic automated preblast** | Checked by the hourly runner, subject to regional send time, automation mode, and Q eligibility. | Check **Send for Qs**, **Send even if no Q**, **Send only if no Q**, or **Disable**. **Send only if no Q** skips the generic fallback when a planned Q or Co-Q is assigned. This is separate from a Q’s scheduled preblast. |
| **Preblast / backblast reminders** | Checked by the hourly runner, with configured times and eligibility conditions. | A settings save does not send an immediate test reminder. Check the event meets the conditions. |
| **Q lineups and regional posting destinations / templates** | Lineups are checked by the hourly runner; delivery follows regional configuration. Other templates apply to the relevant next post/editor. | Check configured channels and times. Do not expect existing Slack posts to move or rewrite themselves. |
| **Kotter reports** | Weekly delivery at the configured day/hour when enabled and eligible; checked by the runner. | Check recipients, thresholds, and the next scheduled report in the [Regional Admin handbook](../../admin/slackbot-guide/#kotter-reports-who-receives-what). |

### Before waiting—or retrying

If the value did not save, waiting will not repair it. If the event is intentionally filtered, forcing refresh will not override the filter. If the source record is correct but a downstream display remains old, report both the save time and the displayed update timestamp, including time zones.

## Why isn’t there one wait time?

The bot has interactive views, saved database records, posted Slack messages, process-local caches, and scheduled scripts. The inspected hourly runner includes calendar images, reminders, automated preblasts, Q lineups, Slack-user updates, and reporting tasks. It also notifies the app to update settings caches after the run.

The production hourly schedule does not prove successful execution for each region or establish the update timing of every website. A failed job, eligibility rule, or separate reporting pipeline can change what you see.

## Before asking for help

Share the old and new values without private information, when you saved, the affected workout date, and where the old value still appears. Say whether reopening the editor shows the new value. That one detail helps distinguish a save problem from a display/update problem.

[Find the right Slack support channel](../get-help/). For attendance issues, also use [the missing-stats checklist](../missing-stats/).

## Source notes

Scheduled task grouping: `apps/slackbot/scripts/hourly_runner.py`. Calendar image generation: `apps/slackbot/scripts/calendar_images.py`. Calendar view behavior: `apps/slackbot/features/calendar/home.py`. Process-local user and regional settings caches: `apps/slackbot/utilities/helper_functions.py`. Inspected source revision: `b6564da4`; production deployment and job execution times were not verified.

Timing verification note: the hourly image schedule was supplied as a verified production finding. Runner task membership and cache notification were checked in source; those are not independent verification of production success. The inspected PAX Vault materialization specification explicitly retains production release gates and does not establish the deployed consumer refresh interval. PAX Vault timing remains an open maintainer question.
