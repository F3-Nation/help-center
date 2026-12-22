---
title: "Can I customize the /fng welcome email?"
description: "Understand the fixed FNG invitation email and the separate customizable Slack welcome DM."
audience: "Admin required"
reviewStatus: "Source reviewed; awaiting maintainer review; live delivery not tested"
topic: "Getting started"
apps: [slackbot]
---

The `/fng` welcome email does **not** have a regional message-template setting. Its wording is defined by the app; it inserts the greeting, region name, and the region’s saved Slack invitation link. Changing the Slack welcome-message template does not change this email.

For local information, social links, and getting-started guidance after someone joins Slack, use the separate customizable **welcome DM**. See the [Regional Admin handbook’s welcome settings](../slackbot-guide/#welcome-messages-and-fng-follow-up).

The DM is sent when someone joins the workspace, if enabled. It cannot replace the invitation email for someone who has not joined Slack yet. Welcome channel posts are another separate delivery path.

For invitation-link setup, see [Set up the Slack invite link used for FNGs](../fng-invite-setup/). For registration and reminder behavior, see [Register an FNG and follow up on his invitation](../../pax/fng-follow-up/).

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
