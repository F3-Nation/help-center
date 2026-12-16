---
title: Change one workout’s start time or location in Slack or F3 Admin
description: A Site Q, Regional Admin, or the workout’s Q or Co-Q can move a future workout in the region’s Slack calendar.
audience: PAX
reviewStatus: Source-reviewed draft; live save not tested
topic: Calendars and Qs
apps: [slackbot, admin]
---

**Yes, a Site Q can change the start time or meeting place for one future workout.** Use **Edit Preblast** in the Slack workspace of the region hosting the workout. The change updates the calendar event itself, not just the announcement. It does not change the recurring schedule.

The workout’s Q or Co-Q and a Regional Admin can also use this route. The [preblast editor for another region](../preblast/#write-a-preblast-for-a-q-in-another-region) doesn’t include these fields.

## Check the end time first

**Editing a preblast keeps the original end time.** If a 5:30–6:15 a.m. workout starts at 5:45 instead, it still ends at 6:15. To keep the full 45 minutes, change both times in F3 Admin as shown below or ask a Regional Admin to [edit the single event in Slack](../../admin/manage-single-events/).

## Update one date in Slack

1. In the host region’s Slack workspace, send `/f3-calendar`.
2. Find the AO and date. Open the workout’s **…** menu and select **Edit Preblast**. If it’s missing, check the region and your assignment.

<div class="annotated-screenshot">
<img src="/media/calendar-leader-menu.png" alt="Calendar Home showing the Sunrise Loop menu with Assign Q and Edit Preblast." />
<span class="screenshot-highlight" aria-hidden="true" style="left:91%;top:43%;width:5%;height:4.5%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:52%;top:68.9%;width:18%;height:4%"></span>
</div>

*Choose Edit Preblast for the correct date and AO.*

3. Change **Start Time**, **Location**, or both. Keep the correct location selected even if you’re only changing the time.
4. Check **Title** and **Preblast**. Make sure the text agrees with the new details. Review the destination and delivery options before selecting **Update**. For a posted message, choose **Update preblast** to edit it rather than **Repost preblast** to post again.

<div class="annotated-screenshot">
<img src="/media/preblast-workout-details.png" alt="Edit Event Preblast with Lake Park, a 5:45 a.m. start, Take myself off Q, and delivery options." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:16.6%;width:90%;height:13%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:80%;top:95%;width:15%;height:3%"></span>
</div>

*Check the location and start time before choosing Update. There’s no end time field here.*

5. Reopen the workout from `/f3-calendar` and check the saved details. Let the AO channel know what changed, especially if PAX already committed.

## Update one date in F3 Admin

You need Editor or Admin access for the workout’s AO, directly or through a parent organization. Being a Site Q alone doesn’t grant this access.

1. Sign in to [Event instances in F3 Admin](https://admin.f3nation.com/event-instances).
2. Find the existing workout by name, AO, and original date. Select its row to open **Edit Event Instance**.

<a class="annotated-screenshot web-table" href="/media/edit-instance-row.png" target="_blank" rel="noopener" aria-label="Open full-size screenshot: Event instances with search, filters, and the Sunrise Loop row for December 19.">
<img src="/media/edit-instance-row.png" alt="Event instances with search, filters, and the Sunrise Loop row for December 19." />
<span class="screenshot-highlight" aria-hidden="true" style="left:1.5%;top:76%;width:26%;height:16%"></span>
</a>

*Select the existing row, not Add Event Instance. Select either web screenshot to enlarge it.*

3. Change **Start time (optional)**, **End time (optional)**, or **Location (optional)** as needed. Check the date and leave the series association intact.
4. Select **Save**. Reopen the row and verify the times and location. Tell the AO channel about the change.

<a class="annotated-screenshot web-form" href="/media/edit-instance-times.png" target="_blank" rel="noopener" aria-label="Open full-size screenshot: Edit Event Instance showing a 5:45 a.m. start, a 6:30 a.m. end, Lake Park, and Save.">
<img src="/media/edit-instance-times.png" alt="Edit Event Instance showing a 5:45 a.m. start, a 6:30 a.m. end, Lake Park, and Save." />
<span class="screenshot-highlight" aria-hidden="true" style="left:5%;top:26.5%;width:90%;height:11.5%"></span>
<span class="screenshot-highlight" aria-hidden="true" style="left:51.5%;top:91.9%;width:43%;height:2.5%"></span>
</a>

*Moving both times keeps the workout at 45 minutes.*

For a new regular time or meeting place, [edit the recurring workout](../../admin/edit-recurring-event/) instead.

Still need help? [Find your Regional ITQ](../organization-and-itqs/#quick-start-find-someone-who-can-help).
