---
title: "Make the Slack calendar work for you"
description: "Save your usual filters or explore workouts in nearby regions."
audience: "PAX"
reviewStatus: "Slack thread guidance reviewed 2026-12-06; not a live procedure test"
topic: "Calendars and Qs"
apps: [slackbot]
---

The December 2026 calendar update added saved filters and events from other regions. Set up the view you reach for most often.

## Save your usual view

1. Open `/f3-calendar` in your regional Slack workspace.
2. Open **Show filters** and choose the AOs and options you want, such as open Q slots.
3. Use **Save view** to keep that filter set for the next time you open the calendar.
4. If workouts seem to disappear later, check your saved filters first. Use **Reset to default** when available to clear the saved view.

<div class="annotated-screenshot">
<img src="/media/calendar-filters.png" alt="Calendar filter controls and Save view button in an illustrative Block Kit preview with synthetic example data." />
<span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:15.21%;width:44.69%;height:3.57%"></span>
</div>

*Choose your filters, then select Save view.*


## Find nearby special events

For the calendar-channel view, open **Calendar Images** from `/f3-calendar`, then choose **Nearby Special Events**. This list includes special events in your own region as well as eligible events from other regions. Adjust its distance and sort controls to explore the list.

<div class="annotated-screenshot">
<img src="/media/nearby-special-events.png" alt="Nearby Special Events with Max distance set to 50 miles, Sort by Distance, and an empty-results message." />
<span aria-hidden="true" class="screenshot-highlight" style="left:3%;top:20%;width:94%;height:20%"></span>
<span aria-hidden="true" class="screenshot-highlight" style="left:3%;top:42%;width:94%;height:20%"></span>
</div>

*Adjust Max distance and Sort by to explore special events. If no events match, try a larger distance.*

You can also find special events in the interactive calendar:

With filters expanded, add **Nearby regions** or search under **Other regions**. Under **Other options**, select **Special events only** if you want that narrower list. Save the view if it will be useful again.

## Edit a preblast for another region

From your home Slack calendar, open the event menu and choose **Edit Preblast**. This is available when your linked F3 identity is the event’s planned Q or Co-Q and the event is public (neither it nor its series is private), active, and not closed. Its region and any associated AO must also be active. Eligibility is checked again when you submit, so changed visibility or Q assignments can prevent saving.

Saving an edit does not always post it. Schedule it when that option is available. If the host has no Slack workspace or channel, it saves without posting. Posting can also fail separately. When posted, it goes to the event region’s Slack, not yours. The host region’s **Take Q from other regions’ calendars** setting controls remote signup, not preblast edits by the event’s existing leaders.

This preblast option does not establish permission to post a backblast from your home workspace. Confirm backblast access with the host region before leading; you may still need to join its Slack workspace.

<div class="annotated-screenshot">
<img src="/media/calendar-options.png" alt="Special events only option in an illustrative Block Kit preview with synthetic example data." />
<span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:24.56%;width:92.08%;height:4.60%"></span><span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:34.94%;width:92.08%;height:4.60%"></span><span aria-hidden="true" class="screenshot-highlight" style="left:3.96%;top:84.79%;width:25%;height:2.38%"></span>
</div>

*Select Special events only under Other options.*


## Change a recurring workout’s weekday

Calendar filters change what you see, not the workout’s schedule. To move a beatdown to a different weekday, an authorized editor must use [F3 Admin to change the recurring workout](../../admin/change-workout-weekday/). Slack’s series settings do not currently offer a weekday field when editing an existing series.
