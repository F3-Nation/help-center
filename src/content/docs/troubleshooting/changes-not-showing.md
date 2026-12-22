---
title: "Missing data and delayed updates across F3 tools"
description: "Tell a saved change from an old screen, a posted message, or a scheduled update."
audience: "PAX"
reviewStatus: "Source-reviewed draft; production UI and deployment timing not fully verified"
topic: "Troubleshooting"
apps: [slackbot, me]
---

If a change looks wrong or is missing, first check whether it saved. Then check the place that still shows the old information.

Missing a workout on **F3 Map or F3 Near Me**? [Check the public listing and visibility settings](../missing-public-event/).

## Quick check

1. Reopen the editor and check the saved value.
2. Confirm the account, Slack workspace, region, AO, and workout date.
3. Close and reopen the Slack calendar or settings window, or reload the web page.
4. Compare the saved details with the older post, image, or report.

- **The saved value is wrong:** ask your Regional ITQ for help checking the save and your access.
- **The saved value is correct:** use the checks below for the view that is out of date.

## An event is missing from a Slack calendar image

1. Confirm the region, AO, workout date, and week shown in the image.
2. Check **Last updated**, including its time-zone label. Calendar images currently label this **CST**.
3. Ask your Regional ITQ to check the event’s **Event Tag**. **Off-The-Books** events are excluded from generated images, even after a refresh.
4. If the tag is correct, the event should stay out of the image. If it was applied by mistake, your ITQ can help arrange a correction.
5. If the event should appear, share the details and image timestamp with your Regional ITQ.

**Off-The-Books** does not itself hide a workout from the interactive Slack calendar. It is different from **Make event private**; see [Private vs. Off-The-Books](../../admin/slackbot-guide/#private-vs-off-the-books).

Calendar images are scheduled to refresh **hourly, on the hour**, plus processing time. A delayed or failed refresh can take longer; this is not a one-hour deadline. Optional [reposting of changed images](../../admin/slackbot-guide/#repost-changed-calendar-images) is separate and limited to at most once an hour.

If workouts are missing from the interactive calendar too, start with [My Slack calendar is blank or missing workouts](../blank-calendar/).

## Update frequencies at a glance

| What you are checking | When it updates and what to check |
| --- | --- |
| **Slack calendar images** | Scheduled hourly, on the hour, plus processing time. Image week, **Last updated**, and **Off-The-Books** tag. |
| **Interactive calendar and saved filters** | When you use the calendar controls; separate from image refreshes. Reopen `/f3-calendar` and check region, AO, date, and other filters. |
| **HCs, Q assignments, workout time, or location** | The saved record and other displays update separately. Reopen the exact workout date. For recurring changes, check whether you edited one event or the series. |
| **F3 Nation profile details** | Saved to the profile; an old screen or post may still show earlier details. Reopen **User Settings** or check F3 Me. A Slack display name is a separate field. |
| **Slack membership and linked profiles** | Checked by the hourly process; accounts still need to link correctly. Correct workspace and F3 Nation profile. See [profiles across workspaces](../../pax/one-profile-many-workspaces/). |
| **PAX Vault stats or corrected attendance** | The production refresh interval has not been confirmed here. It is separate from calendar images. Saved backblast, attendee profile, workout date, and report filters. Use the [missing-stats checklist](../missing-stats/). |
| **A Q’s scheduled preblast** | At the region’s configured day-before send time. Saved delivery choice and **Scheduled Preblast Time**. See [preblast delivery options](../../pax/preblast/#choose-when-to-send). |
| **Automated preblasts and reminders** | Checked hourly; delivery depends on regional settings and eligible workouts. Your Regional ITQ can check the send time and enabled options. A settings save does not send a test message. |
| **Q lineups and posting templates** | Lineups follow regional settings; templates apply to the relevant next post or editor. Channel and delivery time. Existing posts do not automatically move to a new channel. |
| **Kotter reports** | Weekly at the configured day and hour, when enabled and eligible. Recipients, thresholds, and next delivery. See [Kotter report settings](../../admin/slackbot-guide/#kotter-reports-who-receives-what). |

### Before waiting—or retrying

- A value that did not save needs a correction, not more time.
- An event excluded by a filter will stay excluded after a refresh.
- An older post or downloaded image may not match the current saved record.

## Why isn’t there one wait time?

Calendars, Slack posts, images, and statistics update separately. There is no single refresh time that applies to every F3 tool.

## Before asking for help

Send your Regional ITQ:

- The region, AO, and workout date, if relevant.
- What you changed and when you saved it.
- Whether reopening the editor shows the correct value.
- Where the old value appears, with its update timestamp and time zone if shown.

Share screenshots without private profile details.

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).

<span id="source-notes"></span>
