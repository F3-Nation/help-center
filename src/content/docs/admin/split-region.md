---
title: "Split a region (starfish)"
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
2. If there’s no match, check the filters and confirm the region doesn’t already exist. Only then select **Add Region** above the table.

<a class="annotated-screenshot web-table" href="/media/region-admin-add.png" target="_blank" rel="noopener" aria-label="Open full-size screenshot in a new tab: Regions page with no results for Example South, Active and Only Mine filters, and Add Region at the top right.">
<img src="/media/region-admin-add.png" alt="Regions page with no results for Example South, Active and Only Mine filters, and Add Region at the top right." />
<span class="screenshot-highlight" aria-hidden="true" style="left:19.5%;top:20.5%;width:15%;height:8%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:85.8%;top:6.8%;width:10.8%;height:8.2%"></span>
</a>

*The Active and Only Mine filters can hide an existing region. Select any F3 Admin screenshot to enlarge it.*

3. Enter the **Name** and choose the correct **Area or Territory**. If the list is disabled and says no active editable Area or Territory is available, ask an Editor or Admin for that Area or Territory to add the region.

<a class="annotated-screenshot web-form" href="/media/region-admin-create.png" target="_blank" rel="noopener" aria-label="Open full-size screenshot in a new tab: Add Region form with Example South in Name, no editable Area or Territory, Active status and Save Changes.">
<img src="/media/region-admin-create.png" alt="Add Region form with Example South in Name, no editable Area or Territory, Active status and Save Changes." />
<span class="screenshot-highlight" aria-hidden="true" style="left:52%;top:10%;width:40%;height:3.2%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:8%;top:15.5%;width:40%;height:10.5%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:52%;top:91%;width:40%;height:3.2%"></span>
</a>

*Example South needs an eligible parent before you can save it.*

4. Check **Status**, select **Save Changes**, then search for the saved region before moving any AOs.

## Move one AO at a time in F3 Admin

Moving an AO copies its series locations into the destination region and points the series and matching workouts from today onward to those copies. Past workout dates keep their original location references. Check any one-time location changes separately.

1. Open [AOs in F3 Admin](https://admin.f3nation.com/aos). Search for the AO and check its current **Region** before selecting the row.

<a class="annotated-screenshot web-table" href="/media/region-admin-find-ao.png" target="_blank" rel="noopener" aria-label="Open full-size screenshot in a new tab: AOs page with Example Park in the search box and Example North in the Region column of its row.">
<img src="/media/region-admin-find-ao.png" alt="AOs page with Example Park in the search box and Example North in the Region column of its row." />
<span class="screenshot-highlight" aria-hidden="true" style="left:2.2%;top:24%;width:21%;height:10%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:2.5%;top:64%;width:28%;height:10%"></span>
</a>

*Check the current region before moving Example Park.*

2. In **Edit AO**, change **Region** to the destination.

<a class="annotated-screenshot web-form" href="/media/region-admin-move.png" target="_blank" rel="noopener" aria-label="Open full-size screenshot in a new tab: Edit AO form for Example Park with Example South selected in Region and Save Changes above Deactivate AO.">
<img src="/media/region-admin-move.png" alt="Edit AO form for Example Park with Example South selected in Region and Save Changes above Deactivate AO." />
<span class="screenshot-highlight" aria-hidden="true" style="left:8%;top:19%;width:40%;height:3.5%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:52%;top:84.8%;width:40%;height:3.5%"></span>
</a>

*Change the Region for Example Park, then use Save Changes above Deactivate AO.*

3. Select **Save Changes**.
4. Find the AO under its new region. Compare its upcoming workouts and locations with your list before moving the next AO.

If a move fails or a workout appears at the wrong location, note the AO, both region names and the affected dates for your Regional ITQ.

## Connect a new Slack workspace

Keep the original workspace connected to the region staying there. For each new workspace, confirm the destination region exists in F3 Admin, then [install the Slackbot and request a connection](../install-connect/). Select the new region, such as Example South, not the region keeping the original workspace.

After approval, confirm the moved AOs’ workouts appear in the right workspace.

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
