---
title: "Turn off preblast reminder DMs to Qs"
description: "Pause day-before Slack messages for your workspace without stopping preblast posts."
audience: "Admin required"
reviewStatus: "Production source reviewed; live Slack settings not tested"
topic: "Regional administration"
apps: [slackbot]
---

If site Qs write your preblasts, you can stop Slackbot from reminding each workout Q the day before. This changes reminders for the **whole workspace**, not just one AO or one person.

## Turn reminders off in Slack

1. In the workspace you want to change, send `/f3-nation-settings`.
2. Choose **Backblast & Preblast Settings**.

<div class="annotated-screenshot">
<img src="/media/settings-doors.png" alt="Slack Settings with Backblast &amp; Preblast Settings at the upper right." />
<span aria-hidden="true" class="screenshot-highlight" style="left:49%;top:24%;width:46%;height:12%"></span>
</div>

*Settings illustration: choose Backblast & Preblast Settings, not User Settings.*

3. In **General Settings**, find **Preblast reminder DMs to Qs**. Choose **Off** and select **Submit**.
4. Reopen the same settings and confirm **Off** is selected.

Automatic and scheduled preblasts still post as configured. Backblast reminders and other workspaces are unchanged.

## Turn reminders back on

Choose **On** and select **Submit**. Slackbot keeps the previous **Preblast Reminder Time (CST)**. Check that it’s earlier than your [preblast posting times](../slackbot-guide/#preblast-reminders-and-automation) so Qs have time to write.

## Don’t see the switch?

Only active Regional Admins for the region linked to that workspace see it. Check that you’re in the right Slack workspace and ask your Regional ITQ to confirm the region link and your access.

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
