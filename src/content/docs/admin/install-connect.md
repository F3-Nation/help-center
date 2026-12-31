---
title: "Install or reinstall the F3 Nation Slackbot and connect your region"
description: "Install the F3 Nation Slackbot and connect your region, or reinstall it in an already-connected Slack workspace without requesting another migration."
audience: "Admin"
reviewStatus: "Installation guide and Slackbot source reviewed; live flow not tested"
topic: "Regional administration"
apps: [slackbot]
---

Install the F3 Nation Slackbot in the Slack workspace your region will use for calendars, preblasts and backblasts. Installing the app and connecting the workspace to a region are separate steps.

Already connected? Go to [Reinstall the Slackbot](#reinstall-the-slackbot).

## Before you start

- Confirm who can install apps in the Slack workspace and who can configure the region in F3 Nation. These permissions are separate.
- If you’re connecting this workspace to an existing region for the first time, confirm its name in F3 Admin and agree on a migration date.

[install-guide]: https://docs.google.com/document/d/1e7tmuY3irKDt9oy1URQVcxPwxyet1ZY_bVZhGvhESEw/edit?tab=t.8izebhckznu8

## Get started

1. Open the [Slackbot installation instructions][install-guide] in a browser signed in to your regional Slack workspace. Use the current install link there.
2. Check the workspace before allowing installation. If Slack redirects you to **Add to Slack**, check the workspace again.

If you’re connecting this workspace for the first time, continue to [Connect to an existing region](#connect-to-an-existing-region).

## Reinstall the Slackbot

Reinstall **F3 Nation** in an already-connected workspace if someone accidentally removed or disabled it, the app lost permission to access the workspace, or F3 Nation Tech Support asked you to reinstall it. For other problems, [ask for help](../../troubleshooting/get-help/) before trying a reinstall.

:::danger[Do not request another migration]
Reinstalling the app is separate from connecting your workspace to an F3 region. You shouldn’t need a new connection or migration. If you see **Migration Settings** or a prompt to connect or migrate again, stop and [contact F3 Nation Tech Support](../../troubleshooting/get-help/#ask-in-the-f3-nation-slack-workspace).
:::

### Before you reinstall

- Confirm with your Slack workspace admin that no one removed or disabled the app intentionally.
- Ask a Slack workspace admin or someone else authorized to install apps to reinstall it. Being a Regional Admin in F3 Nation lets you manage regional settings but doesn’t give you permission to install apps in Slack.

### Install the app again

1. In a desktop browser, sign in to your region’s Slack workspace.
2. Open the same [Slackbot installation instructions][install-guide] used in **Get started**. Use the current install link there.
3. Check **Workspace** to make sure your region’s workspace is selected. Review the permissions and click **Allow**.
4. If Slack redirects you to **Add to Slack**, follow the prompts and check **Workspace** again before clicking **Allow**.

### Verify the reinstall

1. Have a Regional Admin send `/f3-nation-settings` in the same Slack workspace.
2. Check that **Region Info** and the expected [regional settings](../slackbot-guide/#quick-start-for-a-regional-admin) are available for your region.
3. Send `/f3-calendar` and check that the calendar opens. Confirm that **F3 Nation** can post in the channels your region uses, for example by checking where the next scheduled preblast appears.

If the Slackbot still doesn’t respond or settings are missing, double-check the workspace and the Regional Admin’s account. [Contact F3 Nation Tech Support](../../troubleshooting/get-help/#ask-in-the-f3-nation-slack-workspace) with the command you tried and what happened.

## Connect to an existing region

In the workspace you want to connect, send `/f3-nation-settings`.

<section class="visual-walkthrough slack" aria-label="Slack · Connect a workspace (desktop)">
<p class="walkthrough-label">Slack · Connect a workspace (desktop)</p>
<ol>
<li>
<div class="walkthrough-instruction">
<span class="walkthrough-number" aria-hidden="true">01</span>
<h3>Check the workspace</h3>
<p>Select <strong>Migration Settings</strong>. If you see <strong>Region Info</strong> instead, check which workspace you’re in before continuing.</p>
</div>
<a href="/media/region-slack-migration.png">
<span class="annotated-screenshot">
<img src="/media/region-slack-migration.png" alt="F3 Nation Settings with Migration Settings at the top left." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:31%;width:43%;height:9%"></span>
</span>
<span class="walkthrough-image-link">View F3 Nation Settings</span>
</a>
</li>
<li>
<div class="walkthrough-instruction">
<span class="walkthrough-number" aria-hidden="true">02</span>
<h3>Choose an existing region</h3>
<p>Select <strong>Connect to an existing region</strong>. This requests a workspace connection, not an AO transfer.</p>
</div>
<a href="/media/region-slack-connect.png">
<span class="annotated-screenshot">
<img src="/media/region-slack-connect.png" alt="Connect your workspace with the Connect to an existing region button." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:77%;width:43%;height:14%"></span>
</span>
<span class="walkthrough-image-link">View the connection options</span>
</a>
</li>
<li>
<div class="walkthrough-instruction">
<span class="walkthrough-number" aria-hidden="true">03</span>
<h3>Request the connection</h3>
<p>In <strong>Search for a region</strong>, enter at least three characters and select the destination. Set <strong>Start Date</strong> to the agreed migration date, then select <strong>Request Connection</strong>.</p>
</div>
<a href="/media/region-slack-request.png">
<span class="annotated-screenshot">
<img src="/media/region-slack-request.png" alt="Connect existing region form showing Search for a region, Start Date and Request Connection." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:22%;width:90%;height:6%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:41%;width:90%;height:6%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:65%;top:89%;width:30%;height:6%"></span>
</span>
<span class="walkthrough-image-link">View the connection request</span>
</a>
</li>
</ol>
</section>

Wait for approval. Then configure the [AO channels and posting settings](../slackbot-guide/#quick-start-for-a-regional-admin) and confirm upcoming workouts appear in the intended workspace.

<span id="helpful-links"></span>

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
