---
title: "How Slack joins create F3 Nation profiles and home regions"
description: "Understand automatic Slack member sync, missing home regions, and how direct joins differ from /fng."
audience: "Admin"
reviewStatus: "Source-reviewed draft; production execution not verified"
topic: "Regional administration"
apps: [slackbot]
---

A PAX who joins a connected regional Slack workspace directly can receive an F3 Nation profile and home region without `/fng` or a recorded workout. This depends on the workspace being connected to the correct region, a usable member email, and successful synchronization. Joining Slack, creating an F3 Nation profile, and recording workout attendance are separate actions.

## What the automatic sync does

The hourly runner includes two steps:

1. **Sync Slack members.** In production, the bot fetches members from connected regional workspaces, skipping bots and deactivated accounts. For a member not yet linked to an F3 Nation profile, it uses a usable email from Slack—or an existing stored member email—to find the matching profile or create a new one. A newly created profile receives the region associated with that workspace. Linking an existing profile does not replace its home region.
2. **Fill missing home regions.** For profiles whose home region is blank, a subsequent step uses the earliest planned or attended workout that identifies a region. If none does, it looks for an eligible region linked to one of the PAX’s Slack workspaces. If neither source is available, the region remains blank. This step fills missing values; it is not a routine for changing an already-set home region.

If a profile belongs to several Slack workspaces, do not assume the fallback chooses the most recently joined workspace or the PAX's preferred region. Confirm the resulting home region with the member.

The runner is scheduled hourly, but that is not a completion deadline. A workspace can be skipped or fail while other workspaces are processed. A successful overall run does not by itself prove that this member was linked or this region was processed successfully. See [update timing and verification limits](../../troubleshooting/changes-not-showing/#update-frequencies-at-a-glance).

## Example: a direct Slack join

A new PAX joins Example Region’s Slack workspace using his email address. Nobody runs `/fng`, and no backblast has recorded him yet. If the workspace is correctly connected and the bot can read a usable email, a successful member sync can create his F3 Nation profile with Example Region as his home region.

If that email already matches an existing F3 Nation profile, the bot links the Slack account to it instead. An existing home region stays in place; joining a visiting region's Slack does not move his home region there.

**Already set but wrong?** Syncing Slack membership again won’t fix it. The PAX can [update his profile in F3 Me or Slack](../../pax/f3-me-quick-guide/), or a Regional Admin of the region still on his profile can [change his home region in F3 Admin](../admin-quick-guide/#change-a-paxs-home-region-after-a-move).

## How this differs from `/fng`

`/fng` is an explicit onboarding action. When it creates a new profile, it sets the home region to the region connected to the submitting workspace. If the email already belongs to a profile, it leaves that profile unchanged.

`/fng` can also email the regional Slack invitation and record onboarding contacts for follow-up. Automatic member synchronization is not the `/fng` welcome-email step and does not register the person for a workout. For the command's procedure, see [welcome an FNG](../../pax/fng-follow-up/).

Record actual workout attendance in the correct [backblast](../../pax/backblast/) separately. Do not create attendance or run `/fng` merely to force a profile or home-region update.

## If the profile or home region is still missing

Even after a reported successful sync, check the specific member and workspace:

1. **Confirm the regional connection.** Ask someone with access to the connection settings to verify that the Slack workspace is connected to the intended F3 region. App installation alone is not proof of the right association. See [installation and regional connection](../install-connect/).
2. **Confirm the account is eligible.** Check that it is an active human member account, not a bot or deactivated account.
3. **Check the email and identity link privately.** Confirm that the bot can obtain a usable member email and that it matches the intended F3 Nation profile. Without usable email evidence, the sync can retain an unlinked Slack record rather than create an F3 Nation profile. A name match alone is not enough. For split identities, use the [profile merge guidance](../../pax/duplicate-profile/); do not create another profile.
4. **Check the home-region inputs.** For a blank home region on a linked profile, check the earliest workout record and the workspace's regional association.
5. **Ask support to check both steps.** Request confirmation that member sync and missing-home-region processing completed for the affected workspace and profile, including any skipped workspace, Slack access failure, or linking error. Share the region, workspace and relevant run time through the [support route](../../troubleshooting/get-help/); keep emails and other personal details out of public reports.
