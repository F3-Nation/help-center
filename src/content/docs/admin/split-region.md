---
title: "Split a region"
description: "Decide which region keeps the existing Slack connection, add the other regions and move each AO to its new region in F3 Admin."
audience: "Editor or admin required"
reviewStatus: "Source-reviewed draft; authenticated changes not tested"
topic: "Regional administration"
apps: [admin, slackbot]
---

Use **F3 Admin** to create regions and move AOs (Areas of Operations). **Slack** lets you rename the connected region and request a connection for a new workspace, but its AO editor doesn’t move AOs between regions.

Keep the existing region record for the group staying in the connected Slack workspace. Create records only for the other regions that don’t already exist. Then move the affected AOs to their new regions.

For example, if Example Valley becomes Example North and Example South, and North keeps the workspace, [rename Example Valley](../rename-region/) to Example North. Add Example South and move only South’s AOs.

## Before you start

List each AO, its destination region and the locations of its upcoming workouts. Check who has **Editor** or **Admin** access in F3 Admin for each task, directly or through a parent organization:

- **Rename:** the existing region.
- **Create:** the Area or Territory the new region will belong to. Access to the existing region alone isn’t enough.
- **Move:** both the AO and the destination region.

## Add each new region in F3 Admin

1. Open [Regions in F3 Admin](https://admin.f3nation.com/regions) and search for the destination name. If the correct region already exists, use it instead of adding a duplicate.
2. Select **Add Region** above the table.

<div class="annotated-screenshot">
<img src="/media/region-admin-add.png" alt="Add Region above the Columns menu in F3 Admin." />
<span class="screenshot-highlight" aria-hidden="true" style="left:57%;top:15%;width:37%;height:31%"></span>
</div>

*Use Add Region only for a new destination.*

3. Enter the **Name** and choose the correct **Area or Territory**. If the list is disabled and says no active editable Area or Territory is available, ask an editor or admin for that Area or Territory to add the region.

<div class="annotated-screenshot">
<img src="/media/region-admin-create.png" alt="Add Region with Example South entered and no editable Area or Territory available." />
<span class="screenshot-highlight" aria-hidden="true" style="left:52%;top:33%;width:42%;height:13%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:55%;width:43%;height:39%"></span>
</div>

*Example South needs an eligible parent before you can save it.*

4. Check **Status**, select **Save Changes**, then search for the saved region before moving any AOs.

## Move one AO at a time in F3 Admin

Moving an AO copies its series locations into the destination region and points the series and matching workouts from today onward to those copies. Past workout dates keep their original location references. Check any one-time location changes separately.

1. Open [AOs in F3 Admin](https://admin.f3nation.com/aos). Search for the AO and check its current **Region** before selecting the row.

<div class="annotated-screenshot">
<img src="/media/region-admin-find-ao.png" alt="AO search showing Example Park under Example North." />
<span class="screenshot-highlight" aria-hidden="true" style="left:3%;top:6%;width:47%;height:18%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:3%;top:81%;width:85%;height:15%"></span>
</div>

*Check the current region before moving Example Park.*

2. In **Edit AO**, change **Region** to the destination.

<div class="annotated-screenshot">
<img src="/media/region-admin-move.png" alt="Edit AO showing Example Park with Example South selected in Region." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:79%;width:43%;height:15%"></span>
</div>

*Change the AO’s region, not its name.*

3. Select **Save Changes**.

<div class="annotated-screenshot">
<img src="/media/region-admin-save.png" alt="Cancel and Save Changes at the bottom of the F3 Admin form." />
<span class="screenshot-highlight" aria-hidden="true" style="left:52%;top:23%;width:42%;height:54%"></span>
</div>

*Select Save Changes to keep the edit.*

4. Find the AO under its new region. Compare its upcoming workouts and locations with your list before moving the next AO.

If a move fails or a workout appears at the wrong location, note the AO, both region names and the affected dates for your Regional ITQ.

## Connect a new Slack workspace

Skip this step for the workspace staying with the original region. For a new workspace, have an authorized admin [install the Nation App](../install-connect/) and confirm the destination region exists in F3 Admin first.

1. In the **new workspace**, run `/f3-nation-settings`. Select **Migration Settings**. If you see **Region Info** instead, check which workspace you’re in before continuing.

<div class="annotated-screenshot">
<img src="/media/region-slack-migration.png" alt="F3 Nation Settings with Migration Settings at the top left." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:31%;width:43%;height:9%"></span>
</div>

*Start in the workspace that needs a connection.*

2. Select **Connect to an existing region**. You’re requesting a workspace connection, not moving AOs.

<div class="annotated-screenshot">
<img src="/media/region-slack-connect.png" alt="Connect your workspace with the Connect to an existing region button." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:77%;width:43%;height:14%"></span>
</div>

*Use the region you added in F3 Admin.*

3. In **Search for a region**, type at least three characters and select the destination, such as Example South. Choose the agreed migration date in **Start Date**.
4. Select **Request Connection** and wait for approval.

<div class="annotated-screenshot">
<img src="/media/region-slack-request.png" alt="Connect existing region form showing Search for a region, Start Date and Request Connection." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:22%;width:90%;height:6%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:41%;width:90%;height:6%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:65%;top:89%;width:30%;height:6%"></span>
</div>

*Check the destination and start date before requesting approval.*

5. After approval, check the [AO channels and posting settings](../slackbot-guide/#quick-start-for-a-regional-admin) and confirm upcoming workouts appear in the intended workspace.

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
