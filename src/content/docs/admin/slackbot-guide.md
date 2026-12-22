---
title: "F3 Nation Slackbot: Regional Admin handbook"
description: "Understand the settings menu, posting controls, reminders, and regional support checks."
audience: "Admin required"
reviewStatus: "Source-reviewed draft; production UI and deployment timing not fully verified"
topic: "Handbooks"
apps: [slackbot]
handbookQueries: [slack, slackbot, "F3 Nation Slackbot", "Slackbot handbook", "admin slackbot", "slackbot admin", "regional admin handbook", "slackbot settings"]
---

Use this handbook alongside the [PAX handbook](../../pax/slackbot-guide/). A **Regional Admin** has the **Admin** role for a region in F3 Nation. Being a Slack workspace admin alone does not grant that role.

## Quick start for a Regional Admin

1. Confirm the app is installed in the intended regional workspace and connected to the correct F3 region.
2. Send `/f3-nation-settings` and confirm you see the regional administration menu.
3. Check region information, AO/channel associations, and existing schedules before adding records.
4. Review preblast and backblast destinations separately.
5. Review reminders and scheduled posting times together, so Qs receive a reminder before their preblast is due.
6. Verify one real workflow with an authorized Q. Do not create duplicate production workouts just to test visibility.

[Installation and regional connection](../install-connect/)

Keeping the same Slack workspace? See [Rename a region](../rename-region/) for a name change or [Split/Starfish a Region](../split-region/) if some AOs are moving.

## Settings menu: where each option belongs

| Menu option | Use it for |
| --- | --- |
| Manage Schedules & Events | AO, location, recurring schedule, and individual workout administration |
| General Calendar Settings | Regional calendar behavior |
| Region Info | Regional information |
| SLT Settings | Leadership settings |
| Backblast & Preblast Settings | Posting destinations, templates, automation, reminders, and editing controls |
| Backblast Email Settings | Optional email delivery configuration |
| Custom Field Settings | Regional blast data fields |
| Welcomebot Settings | New-member welcome behavior |
| Reporting Settings | Regional reporting configuration |
| F3versary Announcements | Anniversary announcement configuration |
| Kotter Reports | Re-engagement reporting |
| Downrange | Regional Downrange configuration |
| Paxminer Mapping | Mapping for that integration |
| User Settings | Your own profile |
| Emergency Info Access | Authorized access to emergency information |
| Help Menu | Built-in usage help |

Some features are conditional. For example, Achievement Settings is restricted to configured testing regions in the inspected source. A missing button is not proof the installation failed.


<div class="annotated-screenshot">
<img src="/media/settings-doors.png" alt="Form excerpt illustration: Choose the settings area for the task you need to do." />
<span aria-hidden="true" class="screenshot-highlight" style="left:4%;top:25%;width:92%;height:20%"></span>
</div>

*Form excerpt illustration: Choose the settings area for the task you need to do.*

## Backblast and preblast settings: option reference

### Strava integration

**Enable Strava Integration?** enables or disables the regional integration. Enabling it is not the same as a PAX connecting their personal account.

### Editing lock

**Lock editing of backblasts?** limits edits to a posted backblast to the Q, Co-Qs, original poster, Site Qs, and Regional Admins. Resolve the correct assignment rather than disabling the lock for a single user.

### Weather

**Add weather to backblasts?** controls the displayed temperature, conditions, precipitation, and below-freezing Gloom Misery Index. The form states weather is recorded either way; hiding it is not deleting that data.

### Slack destinations

Preblasts and backblasts have **separate defaults**. Each can use the AO channel or a specified channel. The corresponding specified-channel selector is only needed when that mode is chosen.

Check both settings when one kind of post goes to the right place and the other does not. Also check the AO/channel association and whether the bot can access the destination.

### Templates

**Backblast Moleskine Template / Starter** and **Preblast Moleskine Template / Starter** provide starting text. Do not treat a new template as a bulk rewrite of previously published blasts.

### Preblast reminders and automation

| Option | Meaning |
| --- | --- |
| Preblast Reminder Time | When Qs receive the day-before reminder to prepare their preblast |
| Automated Preblast Options: Send for Qs | Generic automated posts for events with a Q |
| Send even if no Q | Allows generic automated posts without a Q |
| Send only if no Q | Sends the generic fallback only when the event has no planned Q or Co-Q |
| Disable | Disables that generic automated fallback |
| Automated Preblast Time | Day-before time for the generic fallback when the Q has not prepared one |
| Scheduled Preblast Time | Day-before time for a preblast the Q chose to schedule |

With **Send only if no Q**, a planned Q or Co-Q suppresses the generic fallback, even if that leader has no display name. A prepared preblast can still be sent at the scheduled posting time; this option does not cancel it. The preblast reminder also avoids promising a generic fallback when a planned leader is present.

Set the reminder earlier than the posting times. The form labels times **CST**; check the saved setting and observed behavior around daylight-saving changes rather than assuming your phone’s local timezone controls the job.

### Backblast reminders

**Backblast Reminder Count** accepts 0–7. Zero disables reminders; the form describes a default of five. This is a reminder count, not a promise that attendance statistics refresh after that many days.

### HC announcements

**HC Announcement in Preblast Thread** offers Off, Standard, or Snarky. **HC Announcement Target** chooses both HCs and Un-HCs, HCs only, or Un-HCs only. These are replies in the preblast thread, not a substitute for workout attendance.

### Bot action logs

**Bot Action Log Channel** selects where key actions such as event edits are logged. The form describes automatic creation of `#nation_bot_logs` if a log is triggered without a configured channel. Consider the channel’s audience before using it for support.

## Change one date or the repeating schedule?

For a change on one date, edit the event instance. For a repeating change, edit the series. The [workout glossary](../../pax/workout-glossary/) shows how one AO can have three weekly series at the same location.

[Choose the right management screen](../admin-quick-guide/)

## Troubleshoot configuration changes

Check the saved value first, then the destination where you expect the effect. A saved setting, an existing Slack post, and a scheduled job have different lifecycles.

[Changes not showing: refresh checklist](../../troubleshooting/changes-not-showing/)

If a scheduled task appears stuck, gather the region, setting, saved value, affected date, expected posting time, and one example. Escalate through [the support channels](../../troubleshooting/get-help/). Do not use developer-only database or cache controls as ordinary admin remedies.

## General calendar settings

- **Send Q Lineups:** enable or disable lineup messages.
- **How should they be sent?:** choose one per AO or one combined regional lineup.
- **Region Q Lineup Channel:** destination for the combined regional option.
- **Region Q Lineup Day / Time:** choose the weekly sending day and time; the form labels the time CST.
- **Post Calendar Image:** enable or disable generated calendar image posting. Check its channel separately from lineup and blast destinations.

### Repost changed calendar images

In **General Calendar Settings**, **Repost Calendar Image on Changes** applies only when **Post Calendar Image** is **Yes**. Choose **Yes** to post a changed calendar as a new message, at most once an hour. The bot removes the previous calendar post; this is not a promise that every change appears immediately. **No (default)** updates the image in the existing post.

Check the calendar posting channel separately from Q lineup and preblast destinations. This setting changes how calendar messages are posted, not how attendance is recorded.

<div class="annotated-screenshot">
<img src="/media/calendar-image-repost-settings.png" alt="Calendar posting options with Post Calendar Image enabled and Repost Calendar Image on Changes set to No (default)." />
<span aria-hidden="true" class="screenshot-highlight" style="left:3%;top:9.5%;width:93%;height:11%"></span>
<span aria-hidden="true" class="screenshot-highlight" style="left:3%;top:23.5%;width:93%;height:21%"></span>
</div>

*Enable calendar image posting, then choose whether changed images update the original post or appear as a new message.*

### Per-AO lineup options

When the region’s **Send Q Lineups** is **Yes** and **How should they be sent?** is **One Per AO**, **Weeks in each AO lineup** chooses **1 Week** or **2 Weeks**, starting next Monday. **Only post AO lineups with an open Q slot** skips an AO’s entire lineup when every event in that period already has a Q or is closed; it does not filter the message down to open slots. These options do not apply to the combined regional lineup.

In **Edit AO**, **Q Lineup settings for this AO** lets you choose **Use the region's settings** or **Use this AO's own settings**. The AO’s own settings control whether to send its lineup, its day and time, **Only post when a Q slot is open**, and **Weeks to show**. They take effect only when the region enables lineups in **One Per AO** mode. An AO’s own send setting cannot enable lineups when the region has turned them off.

## Email delivery settings

Email is a separate delivery path from a Slack post. **Backblast Email** enables delivery, while **Show email option in form?** controls whether the choice appears to users. The form also contains server, port, sender, recipient, and password fields. Use a region-owned sending account and your provider’s appropriate application credential; do not paste credentials into support threads or screenshots.

**Use Postie formatting for categories?** places the AO name in a category and PAX names in tags for that integration. Confirm the receiving website’s configuration before changing this.

## Automatic profiles and home regions

A direct join to a connected regional Slack workspace can create or link an F3 Nation profile through member synchronization; `/fng` and recorded attendance are not prerequisites. See [how Slack joins create F3 Nation profiles and home regions](../slack-profile-home-region/) for regional configuration, email-linking requirements, the missing-home-region fallback, and troubleshooting.

## Welcome messages and FNG follow-up

The `/fng` invitation email has fixed app-defined wording, not a regional template. The customizable welcome DM is a separate message sent after someone joins Slack; it does not replace the invitation email. See [Can I customize the /fng welcome email?](../fng-welcome-email/).

Welcome DMs and welcome channel posts have separate enable/disable controls. The DM has a configurable rich-text template; channel posts have their own channel selector. Use the welcome message to explain local channels, who can help, and how to find the calendar.

For new profiles added with `/fng`, the submitter is recorded as the battle buddy; **Who brought him to F3?** records a separate contact when supplied. The battle-buddy reminder offers **Every 2 days**, **Every 3 days**, **Weekly**, or **Off**. The default interval is three days, with reminders due on days **3, 6 and 9** after profile creation. The reminder routine checks at **5 p.m. US Central**, including daylight-saving changes; scheduled execution and delivery can fail or be delayed.

Each contact can receive up to **three Slack DMs** while the FNG has not joined the regional workspace. A person recorded in both roles receives only one DM per reminder. The messages ask the contacts to text or call the FNG and include contact details and a usable invitation link when available. Failed deliveries can be retried during a limited catch-up window; do not promise exact delivery dates.

When the FNG joins, the bot notifies his recorded contacts and stops reminders once his F3 Nation profile has a linked Slack account in that workspace. The welcome channel post and welcome DM use their separate controls above. These follow-ups are not recurring emails to the FNG, attendance tracking, or workout preblast/backblast reminders. Existing profiles are not enrolled by resubmitting `/fng` because that command leaves them unchanged.

See [how to register an FNG and handle invitation problems](../../pax/slackbot-guide/#welcome-an-fng-with-fng).

## Custom fields: collect consistent regional details

Open **Custom Field Settings** to review existing fields. Each field offers **Edit field** and **Delete field**; **New custom field** starts another definition.

The editor contains:

| Field | What to enter |
| --- | --- |
| Field name / metric name | A concise name, up to 40 characters |
| Type of entry | Dropdown, Text, or Number |
| Dropdown options | Comma-separated choices; required for a dropdown rather than free text or a number |

Use a dropdown when everyone should choose from the same vocabulary. Use Number for a metric and Text when answers genuinely vary. For example, a synthetic regional metric might be **Sandbags**, with a numeric entry, rather than several differently spelled narrative answers.

Before deleting a field or changing its meaning, check how your region uses its historical answers and reports. The settings screen alone does not establish whether every downstream consumer will reinterpret old values.


<div class="annotated-screenshot">
<img src="/media/custom-field.png" alt="Form excerpt illustration: Choose the entry type before defining dropdown choices." />
<span aria-hidden="true" class="screenshot-highlight" style="left:4%;top:40%;width:92%;height:16%"></span>
</div>

*Form excerpt illustration: Choose the entry type before defining dropdown choices.*

## Reporting: enable it and choose a destination

**Reporting Settings** has a **Reports Enabled** control and **Region Reporting Channel** selector. The channel is required for reports to be sent. Turning reports on without a destination is not a complete setup.

After a change, confirm the saved configuration and the next eligible scheduled report. A report is a generated result, not a live attendance editor. If totals differ, compare the reporting period, region, event inclusion, and identities with the source records before creating replacement backblasts.


<div class="annotated-screenshot">
<img src="/media/reporting-destination.png" alt="Form excerpt illustration: Choose report types and a regional destination channel." />
<span aria-hidden="true" class="screenshot-highlight" style="left:4%;top:54%;width:92%;height:19%"></span>
</div>

*Form excerpt illustration: Choose report types and a regional destination channel.*

## F3versary announcements

| Setting | Choices and effect |
| --- | --- |
| Enable F3versary Announcements | Turns announcements on or off |
| Announcement Channel | Destination for daily announcements |
| Recent attendance requirement | No requirement, 1, 2, 3, 6, or 12 months; requires at least one recorded post in the chosen period |
| Days Before the F3versary | Whole number 0–30; 0 means the anniversary date, with a described default of 14 |

The form states announcements run daily **after 5:00 PM Central**. This is a scheduled processing window, not a guarantee of delivery at exactly 5:00 PM. If someone is missing, check recorded attendance, the configured activity requirement, and the profile’s start-date information before assuming the bot failed.

## Downrange: decide how visitors reach your region

### Invite link sharing

- **Share invite link proactively:** bot users can see the region’s invite link directly.
- **Require a request for invite:** the visitor asks and a Regional Admin approves. A prefilled link can support the approval flow.
- **Direct email invite:** the requester’s email is shared with Regional Admins in the destination region so they can send a Slack invitation. It is not the same as exposing a reusable invitation link.

The **Slack invite link** field holds the invitation destination. The same link goes in the `/fng` welcome email. See [Set up the Slack invite link used for FNGs](../fng-invite-setup/) to create, check, or replace it.


<div class="annotated-screenshot">
<img src="/media/downrange-settings.png" alt="Form excerpt illustration: Invitation policy and the saved invitation link are separate controls." />
<span aria-hidden="true" class="screenshot-highlight" style="left:4%;top:21%;width:74%;height:29%"></span>
</div>

*Form excerpt illustration: Invitation policy and the saved invitation link are separate controls.*

### Backblast cross-posting

**Downrange backblast cross-posting** offers Off or Enabled. When enabled, backblasts in other regions that tag PAX from your region can be cross-posted into your chosen **Cross-post channel**. This destination is distinct from the normal local backblast channel.

### Visiting Qs

**Take Q from other regions’ calendars** offers Allowed or Not allowed. The form states visitors can still HC. Disabling remote Q signup is therefore not the same as hiding the workout or preventing attendance.

## Permissions: who administers what?

[Compare Slackbot permissions for PAX, Site Qs and Regional Admins](../../pax/roles-and-permissions/).

A Slack workspace admin manages Slack membership and workspace controls. A Regional Admin manages the app’s regional configuration. A Q may have event-specific editing rights without being either kind of admin. In F3 Admin, access depends on the role and organization assigned.

When someone cannot see a control, identify the tool and role first. Do not grant broad administration just to make a button appear. Conditional features, regional configuration, and record scope can also explain missing options.


For regional app roles, see [Give someone Regional Admin or Editor access](../give-regional-access/) and [Remove someone’s regional app access](../remove-regional-access/).

## AO, location, series, or event: edit the right object

| Object | Fields to review | Scope |
| --- | --- | --- |
| AO | Title, description, associated Slack channel, default location, logo | The AO’s identity and defaults |
| Location | Name, description, latitude/longitude, street address, second address line, city, state, ZIP, country | A physical meeting place |
| Series | AO, default location/type/tag, times, name, description, options (weekdays, dates, interval, frequency, and monthly week are set when adding; see below) | A recurring workout definition |
| Event | AO, location, type, tag, date, times, name, options | A particular workout date |

### Recurring schedule editor

To add a repeating workout, follow [Create a recurring AO event](../create-recurring-event/).

Choose the AO and default location, then its event type and optional tag. Set the start date. For an ongoing schedule, leave **Set an end date** unchecked or, if there’s no checkbox, leave **End Date** blank. The form describes a one-hour default duration when no end time is provided.

When adding a series, select the weekdays, interval, and frequency. **Series Frequency** distinguishes Week from Month. **Which week of the month?** only applies to monthly schedules; **Last** means the last occurrence of that weekday, not necessarily a fixed fourth week. A blank series name defaults to the AO name plus event type.

If you see **Series duration**, you can [set or clear an end date in Slack](../edit-recurring-event/#set-or-clear-an-end-date-in-slack). Otherwise, [edit the end date in F3 Admin](../edit-recurring-event/#end-a-series-in-f3-admin). The Slack editor for an existing series does not offer weekday, frequency, interval, week-of-month or start date controls. To change an existing workout’s weekday, use [Change a recurring workout’s day of the week](../edit-recurring-event/).

Review these independent options before saving:

- **Make event private:** hides the series from Maps and Region Pages. Do not interpret this as a universal confidentiality control across all tools.
- **Exclude stats from PAX Vault:** excludes the stats from that product; the form explicitly says records can still be queried in BigQuery or custom dashboards.
- **Do not send auto-preblasts:** opts the series out of generic automated preblasts.
- **Highlight on Special Events List:** highlights it in the calendar image channel when enabled.

To reschedule one workout or change its time or location for one day, use [Create, edit, or reschedule a single AO event](../manage-single-events/). To cancel one date, follow [Close or reopen an AO event](../close-workout/), including who has authority, the public closing reason, and which calendars, reminders, and reports change. Closing one date does not end its recurring schedule.

### Location editor

Enter the physical meeting point, not just a recognizable park name. Review both coordinates and written address so a visitor does not navigate to a different entrance. The country field supports locations outside the US. Check the saved event’s location afterward; changing a location’s details and assigning a different location are distinct operations.

### Private vs. Off-The-Books

These are separate controls, not two names for the same setting.

| Control | What it changes | What not to assume |
| --- | --- | --- |
| **Make event private** | The event editor describes this as hiding the event from Maps and Region Pages. In Slack Calendar Home, private events from other regions are excluded; home-region events are not excluded by that privacy check. | Private does not mean hidden everywhere in Slack. |
| **Event Tag: Off-The-Books** | Excludes the event from generated Slack calendar images. | The tag does not itself exclude the event from the interactive Slack calendar list. Other scope, date, and view filters still apply. |

The inspected image-generation query filters Off-The-Books tags, not the Private setting. Making an event private is therefore not a substitute for tagging it Off-The-Books, and choosing Off-The-Books is not a substitute for privacy settings. Choose each control for its intended purpose, not simply to make an event appear or disappear.

For example, a synthetic “Sunrise Loop” event tagged Off-The-Books may remain in the appropriate Slack calendar list while being absent from the generated image. That difference is intentional, not proof of a stale image.

This comparison is based on the event-editor labels, Calendar Home scope/query logic, and calendar-image query in the inspected source. F3 Near Me behavior has not been independently verified here; do not extend this comparison to attendance, notifications, or reporting.


<div class="annotated-screenshot">
<img src="/media/event-visibility.png" alt="Form excerpt illustration: Event Tag, privacy, and statistics exclusion are separate choices." />
<span aria-hidden="true" class="screenshot-highlight" style="left:4%;top:24%;width:92%;height:46%"></span>
</div>

*Form excerpt illustration: Event Tag, privacy, and statistics exclusion are separate choices.*

### Off-The-Books and calendar images

**Events marked Off-The-Books are excluded from generated Slack calendar images.** Before choosing this tag, consider whether the event is intended to appear in those images. Forcing a refresh will not make a correctly tagged event appear.

If the tag was applied accidentally, ask an Editor or Admin with access to that event to open its edit form. In the optional **Event Tag** selector, remove **Off-The-Books**, save the event, and reopen the form to confirm it is no longer selected. The inspected form allows at most one tag, and an empty selection is saved as no event tags. Do not remove a correctly applied tag merely to make the image show the event.

Check that you are correcting the intended date, not changing an entire series unintentionally. Allow the next applicable image refresh: production is scheduled hourly, on the hour, plus processing time—not a guaranteed maximum wait. See [missing-image troubleshooting](../../troubleshooting/changes-not-showing/#an-event-is-missing-from-a-slack-calendar-image).

The exact navigation into the editor varies by access and entry point; this is not a PAX self-service instruction or a claim that the Slack workspace admin role alone grants event editing. The verified field is **Event Tag**. This image-filtering rule is not evidence of effects on attendance, reporting, notifications, or other calendars.

## SLT assignments

To [assign or remove a Site Q or regional leader](../leadership-assignments/), use **SLT Settings** or F3 Admin. **New Position** and **Edit Positions** manage custom position definitions. A title’s name alone is not proof that every tool grants that person the same permissions.

## Kotter reports: who receives what?

The weekly schedule has an enable switch, a send day, and a send hour labelled CST. The form describes Monday at 08:00 as its fallback when day/hour are unspecified.

**AO reports to Site Qs** go to matching Site Qs based on the AO the Kotter posts at most. Rows with no Site Q match are not sent as AO reports. This is different from sending the full regional list.

For the **full list**, select Regional Admins, individual recipients, or both. **Group** sends a shared conversation; **Individual** sends separate DMs. Merely enabling weekly reports does not select full-list recipients.

| Threshold | Form-described default | Meaning |
| --- | --- | --- |
| No-post threshold weeks | 2 | Inactivity period used to trigger the report |
| Remove-after weeks | Two weeks beyond the no-post threshold | Upper cutoff for inclusion; 0 means no cutoff and a configured cutoff must exceed the threshold |
| Home AO capture weeks | 8 | History window used to determine home AO |
| No-Q threshold weeks | 12 | Period used for Q inactivity |
| No-Q minimum posts | 4 | Posting threshold involved in the Q report |

“Remove-after” here describes the report’s inclusion cutoff, not permission to delete an F3 Nation user or Slack membership. Keep outreach lists in their intended audience.


<div class="annotated-screenshot">
<img src="/media/kotter-cutoff.png" alt="Form excerpt illustration: The no-post threshold and removal cutoff serve different purposes." />
<span aria-hidden="true" class="screenshot-highlight" style="left:4%;top:25%;width:92%;height:47%"></span>
</div>

*Form excerpt illustration: The no-post threshold and removal cutoff serve different purposes.*

### Can I exclude one PAX from the Kotter list?

The inspected Kotter Report settings do not offer a per-person exclusion list. Use the thresholds above to change who qualifies; these settings apply across the report, not to a named individual.

If long-inactive PAX keep appearing, check **Remove-after weeks**. Leaving it blank uses two weeks beyond the no-post threshold: with the default 2-week threshold, that is 4 weeks since the last post. Entering **0** means no cutoff. This changes report inclusion only; it does not delete profiles or attendance history. Do not delete a profile to clean up an outreach list.

For example, a region that wants a shorter outreach window can review its cutoff with its leadership rather than trying to remove individual PAX. Check the next scheduled report after saving settings.

For custom challenge trackers and reporting access, see [custom dashboards and challenge trackers](../custom-reporting/).

## Paxminer mapping

The mapping form identifies an **Originating Channel** and assigns its records to a **Region**, **AO**, and **Event Type**. Check all four together before saving. The form notes that an archived channel may need to be unarchived to appear in the selector; changing archive state is a regional operational decision, not an automatic troubleshooting step.

A channel-name match is not enough to establish that historical data belongs to the currently selected AO. Record the intended mapping before making changes, and investigate an incorrect import before re-importing a second copy.

## Achievements: conditional regional feature

Achievement Settings is conditional in the inspected code. Its absence in an ordinary region is not evidence of a broken permissions assignment.

Where enabled, reporting can be Enabled or Disabled, with a reporting channel and three delivery modes: individual channel announcements, a daily summary, or individual PAX DMs. The DM-only mode does not use the channel; individual channel announcements can generate many notifications.

An achievement definition includes name, description, image URL, award mode, period, metric, threshold, and inclusion/exclusion filters for categories, event types, and event tags. The threshold is the minimum value to earn it. Review the combination rather than assuming its title fully defines eligibility. The manual-award screen selects an achievement, PAX, and achievement date.


## Turn off one AO’s monthly summary

In **Edit AO**, under **Monthly Summary**, select **Do not post the monthly summary to this AO's channel** to opt that AO out. This is separate from its Q lineup settings; disabling a monthly summary does not itself turn off Q lineups.

<div class="annotated-screenshot">
<img src="/media/ao-monthly-summary.png" alt="Monthly Summary setting in Edit AO with Do not post the monthly summary to this AO's channel selected." />
<span aria-hidden="true" class="screenshot-highlight" style="left:3%;top:32%;width:94%;height:26%"></span>
</div>

*Select this checkbox to stop the monthly summary in this AO’s channel.*

## Understand the Gloom Misery Index

When the displayed feels-like temperature is below 32°F, the Gloom Misery Index adds the degrees below freezing to the PAX count: `(32 − feels-like °F) + PAX count`. For example, 19°F feels-like and 8 PAX gives `13 + 8 = 21`. The calculation uses the whole-degree temperature shown on the backblast; it is not displayed at or above freezing.

## Closed workouts and missing backblasts

[Missing Backblasts](../../pax/missing-backblasts/) excludes closed workouts. If a workout is closed after you opened the list, its **Notify Q** action skips the reminder and refreshes the list with a notice. Do not reopen a legitimately closed workout just to make it appear in the report.

## Source notes

This reference was checked against Nation application source revision `b6564da4`. The settings menu and blast/email/welcome form definitions are in `apps/slackbot/utilities/slack/forms.py`; access checks and initial values are in `apps/slackbot/features/config.py`; calendar configuration is in `apps/slackbot/features/calendar/config.py`. The revision describes inspected source, not a verified production deployment.

## Update timing reference

See [update frequencies at a glance](../../troubleshooting/changes-not-showing/#update-frequencies-at-a-glance) for calendar images, profiles, settings, PAX Vault statistics, and scheduled posts. The table distinguishes verified schedules from timing that still needs confirmation.
