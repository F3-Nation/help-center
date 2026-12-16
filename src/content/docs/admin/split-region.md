---
title: "Split a region"
description: "Decide which region keeps the existing Slack connection, add the other regions and move each AO to its new region in F3 Admin."
audience: "Editor or admin required"
reviewStatus: "Source-reviewed draft; authenticated changes not tested"
topic: "Regional administration"
apps: [admin, slackbot]
---

Keep the existing region record for the group staying in the connected Slack workspace. Create records only for the other regions that don’t already exist. Then move the affected AOs (Areas of Operations) to their new regions.

For example, if Example Valley becomes Example North and Example South, and North keeps the workspace, [rename Example Valley](../rename-region/) to Example North. Add Example South and move only South’s AOs.

## Before you start

List each AO, its destination region and the locations of its upcoming workouts. Check who has **Editor** or **Admin** access in F3 Admin for each task, directly or through a parent organization:

- **Rename:** the existing region.
- **Create:** the Area or Territory the new region will belong to. Access to the existing region alone isn’t enough.
- **Move:** both the AO and the destination region.

## Add each new region

1. Open [Regions in F3 Admin](https://admin.f3nation.com/regions) and search for the destination name. If the correct region already exists, use it instead of adding a duplicate.
2. Select **Add Region**. Enter the **Name** and choose the correct **Area or Territory**.
3. Check **Status**, select **Save Changes**, then search for the saved region before moving any AOs.

## Move one AO at a time

Moving an AO copies its series locations into the destination region and points the series and matching workouts from today onward to those copies. Past workout dates keep their original location references. Check any one-time location changes separately.

1. Open [AOs in F3 Admin](https://admin.f3nation.com/aos). Search for the AO and check its current **Region** before selecting the row.
2. In **Edit AO**, change **Region** to the destination and select **Save Changes**.
3. Find the AO under its new region. Compare its upcoming workouts and locations with your list before moving the next AO.

If a move fails or a workout appears at the wrong location, note the AO, both region names and the affected dates for your Regional ITQ.

## Check Slack separately

Adding a region doesn’t connect a new Slack workspace. For each new workspace, follow [Install the Nation App and connect your region](../install-connect/). Check the [AO channels and posting settings](../slackbot-guide/#quick-start-for-a-regional-admin) in each workspace.

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
