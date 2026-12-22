---
title: "Set up the Slack invite link used for FNGs"
description: "Save or replace the Slack invite link for /fng welcome emails and help an FNG who didn’t get a working invitation."
audience: "Admin required"
reviewStatus: "Slack Help and Slackbot source reviewed 2026-12-18 UTC; live flow not tested"
topic: "Regional administration"
apps: [slackbot]
---

The F3 Nation Slackbot uses the link saved in **Downrange** for the `/fng` welcome email. Without a usable URL, `/fng` can still create an F3 Nation profile, but it won’t send the email. The FNG still needs to join Slack.

You need two separate permissions. They can belong to different people:

- **In Slack:** Someone with permission to create invite links in your regional workspace can copy the link and share it privately with a Regional Admin.
- **In F3 Nation:** A Regional Admin saves the link in Slackbot. If you already have a current link, [skip to the settings](#save-the-link-for-fng).

## Create the workspace invitation

### Desktop

1. Click your regional workspace name in Slack’s sidebar and select **Invite people to...**. On Mac, you can also choose **File** → **Invite People**.
2. Select **Invite link**, then **Copy**. If you see **Copy invite link** instead, select it.

Some workspaces offer **Never expires** under **Edit link settings**. If you change the expiration setting, save your changes and copy the updated link.

<div class="annotated-screenshot">
<img src="/media/slack-invite-desktop.png" alt="Slack desktop invitation dialog with the Invite link tab selected and Copy beside the link." />
<span aria-hidden="true" class="screenshot-highlight" style="left:65%;top:32%;width:17%;height:14%"></span>
<span aria-hidden="true" class="screenshot-highlight" style="left:78%;top:79%;width:13%;height:15%"></span>
</div>

*Choose **Invite link** instead of **Email** to copy a link for Slackbot.*

### iPhone

1. Open **Home** in the Slack app and swipe right.
2. Tap the **three dots** next to your regional workspace name, then **Invite Members**.
3. Tap **Share a link** and share it privately with the Regional Admin who will save it.

<div class="annotated-screenshot">
<img src="/media/slack-invite-iphone-home.png" alt="Slack on iPhone with Home selected at the left of the bottom navigation bar." />
<span aria-hidden="true" class="screenshot-highlight" style="left:4%;top:17%;width:9%;height:64%"></span>
</div>

*Start on **Home**, then swipe right to find your workspace.*

### Android

Slack’s Android app can’t create invite links. Use [Slack on desktop](#desktop) or ask someone with invite permissions to send you the link privately.

### Check the link before saving

Open the link privately and check that Slack names the right workspace. You don’t need to join or create a test profile.

[Slack’s invitation guide](https://slack.com/help/articles/201330256-invite-new-members-to-your-workspace) lists a 30-day lifetime and up to 400 people per link. Even a link with no expiration date can reach its usage limit or be deactivated.

**If your link has an expiration date**, repeat the [invitation steps](#create-the-workspace-invitation) before then to get a new link from Slack. Then [save the new link in **Downrange**](#save-the-link-for-fng) so future `/fng` emails use it.

If you can’t create a link, ask a Slack workspace owner or admin for help. Slack hides this option when single sign-on (SSO) is enabled.

## Save the link for `/fng`

1. In your region’s Slack workspace, send `/f3-nation-settings`.
2. Select **Downrange** and scroll to **Admin: Downrange Settings**. If you don’t see that section, ask a Regional Admin to update the link.
3. Paste just the invitation URL into **Slack invite link**. Although the field says **optional**, saving it empty clears the link.
4. Leave **Invite link sharing** unchanged. It controls [how visitors get an invite](../slackbot-guide/#invite-link-sharing), not whether `/fng` can email the link. **Share invite link proactively** makes the link visible to any bot user.
5. Select **Save Admin Settings**. Reopen **Downrange** and check that **Slack invite link** shows the URL you just saved.

<div class="annotated-screenshot">
<img src="/media/downrange-settings.png" alt="Downrange illustration showing the Slack invite link field below the three Invite link sharing options." />
<span aria-hidden="true" class="screenshot-highlight" style="left:4%;top:64%;width:92%;height:11%"></span>
</div>

*Form excerpt illustration: Paste the URL below the sharing options. Scroll to the bottom of the form to save.*

## Check and maintain the invitation

Saving the link doesn’t resend earlier emails. If the FNG already has a profile, help him join with the same email address he used for registration rather than creating another profile.

| What happened | What to do |
| --- | --- |
| `/fng` reported no Slack invite link | Save the link above, then send it privately to the FNG. |
| Slackbot couldn’t send the email | Ask the person who ran `/fng` to check their direct messages or the command result for the link to forward. |
| Slack won’t accept the invitation | If the link expired, reached its limit, or was deactivated, create a replacement, save it in **Downrange**, and send the new link privately. |
| He joined Slack but reminders continue | Check [how Slackbot recognizes a new member](../../pax/fng-follow-up/#why-am-i-getting-battle-buddy-reminders) before replacing the link. |

## Still need help?

[Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
