---
title: "Register an FNG in Slack and follow up on his invitation"
description: "Use /fng to register a newcomer, check his Slack invitation and understand battle buddy reminders."
audience: "PAX"
reviewStatus: "Source-reviewed draft; live flow not tested"
topic: "Getting started"
apps: [slackbot]
taskQueries: ["/fng", "battle buddy"]
---

Use the F3 Nation Slackbot’s `/fng` command in your region’s Slack workspace to register a newcomer (FNG) and invite him to Slack. **Creating a profile and sending the invitation can have different results.** Check both before trying again.

## Start here

1. Confirm he’s new, not a visiting or returning PAX. Ask which email address he’ll use for Slack.
2. Send `/fng` in your regional workspace. Enter **First name**, **Last name** and **Email**. Check the address with him.
3. If he’s been named, enter his **F3 name**. Otherwise, leave it blank. **Cell phone** and **Who brought him to F3?** are optional.
4. Read the invitation status, select **Create** and check the result.

## Check the profile and invitation

For a new email, Slackbot creates an F3 Nation profile with your region as his home region. If the email already has a profile, Slackbot leaves it unchanged but can still send an invitation. Resubmitting does not enroll an existing profile in follow-up reminders.

| Result | What to do |
| --- | --- |
| Invitation emailed | Ask him to join with the same email so his Slack account can link to his profile. |
| No usable invitation link | A profile can still be created. Ask a Regional Admin to [check the region’s Slack invite link](../../admin/fng-invite-setup/) rather than creating another profile. |
| Email failed | Check your Slack direct messages (DMs) for a link to forward privately. If the DM also failed, check the result for the link. |
| Profile creation failed | No invitation was sent. Check the error before retrying. |

Record his attendance separately in the [workout’s backblast](../backblast/). Keep contact details and invite links out of public posts.

<span id="why-am-i-getting-fng-reminders"></span>

## Why am I getting battle buddy reminders?

For a new profile, Slackbot records you as the **battle buddy** if it can identify your F3 Nation profile. The person you chose under **Who brought him to F3?** is a separate contact. If you’re both, you get one DM per reminder, not two.

When a battle buddy is recorded, each contact can get up to three DMs asking them to call or text the FNG about joining Slack. Use the contact details and invitation link in the message when available. These aren’t repeat emails to the FNG or reminders about missed workouts.

By default, reminders are due **3, 6 and 9 days** after registration. Delivery can be delayed. Regional Admins can [change the interval or turn reminders off](../../admin/slackbot-guide/#welcome-messages-and-fng-follow-up).

When he joins his home region’s workspace with the matching email, Slackbot can notify the recorded contacts. Reminders stop once his F3 Nation profile is linked to a Slack account in that workspace. If he joined but reminders continue, ask your Regional ITQ to check the link privately instead of creating another profile.

Still need help? [Find your Regional ITQ](../organization-and-itqs/#quick-start-find-someone-who-can-help).
