---
title: "Split a region (starfish)"
description: "Plan a starfish or swarming launch, connect Slack, prepare PAX, move AOs in F3 Admin and check Q assignments in both regions."
audience: "Editor or admin required"
reviewStatus: "Source-reviewed draft; authenticated changes not tested"
topic: "Regional administration"
apps: [admin, slackbot]
---

**Set up the new region and its Slack workspace before moving any workouts.** Invite PAX, record upcoming Q assignments, then move one AO (Area of Operations) at a time in **F3 Admin**. The Slack AO editor can’t move an AO between regions.

For example, if Example Valley splits into Example North and Example South, keep the existing region record and Slack workspace for North. [Rename Example Valley](../rename-region/) to Example North, set up Example South and move only South’s AOs. If only the name changes, stop after the rename.

## Before you start

1. **Pick a launch date.** Tell PAX when to start using the new calendar and where to post the last backblast before the split. Allow time for both region setup and Slack connection approval.
2. **Confirm the new region.** Coordinate with your [Sector Expansion Q](https://org.f3nation.com/) or use [Start a Region](https://f3nation.com/start-region) to reach the expansion team. Explain that you’re splitting an existing region. Confirm the name and parent Area or Territory before creating anything.
3. **Make a move list.** For each AO, note its destination, Slack channel, upcoming workout dates, times and locations. Flag any dates that meet somewhere different from the usual spot.

Check who has **Editor** or **Admin** access in F3 Admin for each task, directly or through a parent organization:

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

## Connect a new Slack workspace

Keep the original workspace connected to Example North. For Example South, complete these steps **before launch**:

1. **Prepare Slack.** [Create a Slack workspace](https://slack.com/help/articles/206845317-Create-a-Slack-workspace) if needed. Create AO and announcement channels. Ask your communications lead (CommZ Q) to choose default channels for new members and review welcome messages so each signup doesn’t notify everyone. Add any custom emoji your region uses.
2. **Choose who sends the request.** Approval also attempts to give the requester Regional Admin access. Have someone who should hold that role submit the request.
3. **Connect the right region.** [Install the F3 Nation Slackbot and request a connection](../install-connect/) from the new workspace. Choose Example South, not Example North. Set **Start Date** to the agreed migration date. Choose today if you’re ready to start today. A future date can keep PAX from starting a backblast until that date. This setting doesn’t schedule the AO move.
4. **Wait for approval.** Confirm the connection names Example South. It’s OK if South’s calendar has no workouts yet. Don’t recreate North’s workouts to fill it.

### Get PAX ready

Invite PAX early enough to check their profiles and calendars. Here’s a message you can adapt:

> We’re moving Example Park to Example South on [launch date]. Join the new Slack workspace using the same email address you use in our current workspace. Set up your Slack name and photo there, then check that you see your usual F3 Nation profile. Write down the AO, date and time of each workout you’ve signed up to Q. On launch day, check your home region and confirm your Qs in the new calendar.

A new Slack account is separate from an F3 Nation profile. [Slackbot uses email to match profiles](../slack-profile-home-region/). If someone sees a second profile, [check for a duplicate](../../pax/duplicate-profile/) before they sign up again.

## Launch day

1. **Site Qs:** Before the first move, add Q names to your move list. If you want a calendar backup, take screenshots now. For example: *Example Park · Saturday, May 8 · 6:30 am · south entrance · Q: Example Joe*. Moving an AO updates locations on existing workouts. Use your list to check the signups afterward.
2. **PAX:** If the new region is now your home, [update your home region in F3 Me or Slack](../../pax/f3-me-quick-guide/). Joining a new workspace doesn’t replace an existing home region. Reopen your profile to confirm the change.
3. **Regional team:** Confirm the workspace connection is approved, PAX have had time to join and the Site Qs have their lists. Then start with one AO.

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

## Check both regions after the move

1. **Regional Admins:** In the new workspace, [match AOs to channels and check posting settings](../slackbot-guide/#quick-start-for-a-regional-admin). Check preblast and backblast destinations separately. Review the original workspace too, so announcements for the remaining AOs still go to the right channels.
2. **Site Qs:** Open `/f3-calendar` in each workspace. Check the region and AO, not just the workout name. Compare dates, times, locations and Qs with your list. Check that Example Park appears under South and that North’s remaining AOs are still on North’s calendar.
3. **PAX:** Confirm your upcoming Qs. If a workout is missing, [check calendar filters](../../pax/calendar-views/) first. If the workout is there but the Q slot is open, confirm with the Site Q before using [**Take Q**](../../pax/slackbot-guide/#quick-start-your-first-workout). Don’t create another workout or replace someone else’s signup.

If a move fails or a workout looks wrong, pause before moving the next AO. Give your Regional ITQ the AO, both region names, the affected dates and what you expected to see.

*This guide draws on the [Starfish/Swarming Instructions](https://docs.google.com/document/d/1e7tmuY3irKDt9oy1URQVcxPwxyet1ZY_bVZhGvhESEw/edit?tab=t.n94uici1lrt2). Thanks to Bamm-Bamm (Vanguard AZ) for documenting his region’s launch and sharing practical steps for getting PAX ready.*

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
