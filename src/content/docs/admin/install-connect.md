---
title: "Install the F3 Nation Slackbot and connect your region"
description: "Connect your regional Slack workspace to the F3 Nation Slackbot."
audience: "Admin"
reviewStatus: "Document guidance reviewed; live flow not tested"
topic: "Regional administration"
apps: [slackbot]
---

Install the F3 Nation Slackbot in the Slack workspace your region will use for calendars, preblasts and backblasts. Installing the app and connecting the workspace to a region are separate steps.

## Before you start

- Confirm who can install apps in the Slack workspace and who can configure the region in F3 Nation. These permissions are separate.
- For an existing region, confirm its name in F3 Admin and agree on a migration date.

## Get started

1. Open the [Slackbot installation instructions](https://docs.google.com/document/d/1e7tmuY3irKDt9oy1URQVcxPwxyet1ZY_bVZhGvhESEw/edit?tab=t.8izebhckznu8) in a browser signed in to your regional Slack workspace. Use the current install link there.
2. Check the workspace before allowing installation. If Slack redirects you to **Add to Slack**, check the workspace again.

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
