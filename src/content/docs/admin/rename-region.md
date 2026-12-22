---
title: "Rename a region"
description: "Change a region’s name in Slack or F3 Admin without creating a new record or replacing its Slack workspace connection."
audience: "Editor or admin required"
reviewStatus: "Source-reviewed draft; authenticated changes not tested"
topic: "Regional administration"
apps: [admin, slackbot]
---

To rename a region, edit its existing record **once**, in Slack or F3 Admin. For example, change Example Valley to Example North rather than using **Add Region**.

A rename keeps the region’s ID, so the existing Slack workspace connection and past workout records stay in place. It doesn’t rename the Slack workspace or move any AOs (Areas of Operations). If some AOs are leaving, see [Split a region (starfish)](../split-region/).

## Rename in Slack

Use this option if you’re a Regional Admin for the region connected to this Slack workspace. Being a Slack workspace admin alone doesn’t grant that access.

1. In the workspace connected to the region you want to rename, run `/f3-nation-settings`.
2. Under **Region Management**, select **Region Info**.

<div class="annotated-screenshot">
<img src="/media/region-slack-menu.png" alt="F3 Nation Settings with Region Info beside SLT Settings under Region Management." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:69%;width:43%;height:7%"></span>
</div>

*Choose Region Info, not SLT Settings.*

3. In **Edit Region**, confirm the current **Region Title**, then replace it with the new name.
4. Check **Region Admins** before submitting. This form also saves the list of Regional Admins. Removing someone from the list can remove their Regional Admin access. If anyone is missing, close the form and use F3 Admin for a name-only change.

<div class="annotated-screenshot">
<img src="/media/region-slack-title.png" alt="Edit Region showing Example North in Region Title, the Region Admins selector and Submit." />
<span class="screenshot-highlight" aria-hidden="true" style="left:4.5%;top:17.5%;width:90%;height:5.5%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:4.5%;top:72%;width:90%;height:5.5%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:80.5%;top:91.5%;width:14%;height:5%"></span>
</div>

*Change the title and keep the existing Regional Admins selected.*

5. Leave the other settings unchanged and select **Submit**. Reopen **Region Info** to confirm the new title and the **Region Admins** list.

## Rename in F3 Admin

You need **Editor** or **Admin** access for the region, directly or through a parent organization. Use this route if you have Editor access but don’t see **Region Info** in Slack.

1. Sign in to [Regions in F3 Admin](https://admin.f3nation.com/regions).
2. Search for the current name and select the region’s row.

<a class="annotated-screenshot web-table" href="/media/region-admin-find.png" target="_blank" rel="noopener" aria-label="Open full-size screenshot in a new tab: Regions page with Example Valley in the search box and its full row under the Region, Area and Sector headings.">
<img src="/media/region-admin-find.png" alt="Regions page with Example Valley in the search box and its full row under the Region, Area and Sector headings." />
<span class="screenshot-highlight" aria-hidden="true" style="left:2.2%;top:24%;width:16%;height:10%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:2.5%;top:64%;width:33%;height:10%"></span>
</a>

*Check the name and area before opening the row. Select any F3 Admin screenshot to enlarge it.*

3. In **Edit Region**, note the **ID**. Change **Name** only. Leave **Area or Territory** and **Status** unchanged.

<a class="annotated-screenshot web-form" href="/media/region-admin-rename.png" target="_blank" rel="noopener" aria-label="Open full-size screenshot in a new tab: Edit Region form showing ID 4100, Example North in Name and Save Changes above Deactivate Region.">
<img src="/media/region-admin-rename.png" alt="Edit Region form showing ID 4100, Example North in Name and Save Changes above Deactivate Region." />
<span class="screenshot-highlight" aria-hidden="true" style="left:52%;top:9.2%;width:40%;height:3.1%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:52%;top:87%;width:40%;height:3%"></span>
</a>

*Check the ID and new name, then use Save Changes above Deactivate Region.*

4. Select **Save Changes**.
5. Search for the new name and reopen the region. Confirm the **ID** matches the one you noted.

## If the change doesn’t appear

Reopen the record in the tool you used. If you can’t save, ask a Regional Admin to [check your access](../give-regional-access/) rather than adding another region.

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
