---
title: "Set up the Slack invite link used for FNGs"
description: "Check the regional invitation setting before sending new PAX in circles."
audience: "Admin"
reviewStatus: "Slack Help checked 2026-12-07; regional setup guidance reviewed; not a live procedure test"
topic: "Regional administration"
---

<span class="permission-pill">Admin required</span>

If the FNG workflow cannot provide a usable Slack invitation, check the region’s saved invite link.

## Create the workspace invitation

Use Slack on desktop or in a browser, in the intended regional workspace. You need permission to invite members; Nation App admin access does not automatically grant Slack invitation permissions.

1. Click the workspace name in Slack’s sidebar.
2. Choose **Invite people to...**.
3. Choose **Copy invite link**.
4. Open **Edit link settings** to review expiration options. If your workspace offers **Never expires**, prefer it for this reusable FNG setup, provided your workspace owner approves. Save the setting and copy the resulting link.

A non-expiring link reduces replacement work, but does not guarantee permanent validity. Slack’s current help documents a 30-day lifetime and a 400-person limit; it does not confirm a universally available non-expiring option. If **Never expires** is absent, use the available expiration setting and arrange to replace the saved link before it expires. Do not assume an older link is still valid.

If link creation is unavailable, ask a workspace owner/admin; SSO can disable it. Keep the invitation private to intended recipients, not in public documentation.

See [Slack’s invitation instructions](https://slack.com/help/articles/201330256-invite-new-members-to-your-workspace).

## Save the link for `/fng`

1. In the correct regional workspace, open `/f3-nation-settings`.
2. Open **Downrange** and find **Slack invite link**.
3. Save a valid invitation for the intended workspace. Confirm the destination and any expiration or usage restrictions before sharing it.
4. If a new PAX still cannot join, ask a workspace admin to check the invite privately. Do not assume creating a Nation profile also creates a Slack membership.

An FNG-reminder issue can have a different cause from an invitation failure. If someone has already joined but reminders continue, report that symptom instead of creating another identity.


<div class="annotated-screenshot">
<img src="/help-center/media/downrange-settings.png" alt="Form excerpt illustration: Save the regional invitation in Slack invite link." />
<span aria-hidden="true" class="screenshot-highlight" style="left:4%;top:64%;width:92%;height:11%"></span>
</div>

*Form excerpt illustration: Save the regional invitation in Slack invite link.*

## Check and maintain the invitation

Confirm privately that the copied link points to the correct regional workspace and is still usable before relying on `/fng`. Opening an invitation is not the same as testing a complete FNG registration. Do not create a dummy PAX profile just to test delivery.

When a link expires, reaches its usage limit, or is deactivated, create a replacement and update **Slack invite link** in **Downrange**. A link saved in the Nation App does not become non-expiring simply because it is stored there.
