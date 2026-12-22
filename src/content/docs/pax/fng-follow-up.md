---
title: "How does /fng welcome a new guy and handle follow-ups?"
description: "Add an FNG, send his Slack invitation, and understand battle buddy reminders when he has not joined."
audience: "PAX"
reviewStatus: "Source-reviewed draft; live flow not tested"
topic: "Getting started"
apps: [slackbot]
taskQueries: ["/fng", "battle buddy"]
---

`/fng` creates an F3 Nation profile for a new guy and emails your region's Slack invitation when a usable invite link is configured. For a new profile, it records you as his **battle buddy** and can remind you and whoever brought him to help him join Slack.

## Start here

- [Register an FNG, check the invitation result, and understand follow-ups](../slackbot-guide/#welcome-an-fng-with-fng).
- [Change the reminder frequency or turn reminders off](../../admin/slackbot-guide/#welcome-messages-and-fng-follow-up) (Regional Admin).

## Why am I getting FNG reminders?

The bot has you recorded as the battle buddy or the person who brought him, and it has not recognized his F3 Nation profile as joined to the regional Slack workspace. These Slack DMs ask you to follow up personally; they do not mean he missed a workout. See the [handbook's follow-up explanation](../slackbot-guide/#follow-up-until-he-joins-slack).

Adding an FNG does not record attendance. Include him in the correct [backblast](../backblast/) separately.
