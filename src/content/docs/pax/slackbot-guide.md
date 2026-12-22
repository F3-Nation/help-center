---
title: "F3 Nation Slackbot: quick start and PAX handbook"
description: "From your first calendar visit to taking the Q, posting blasts, and managing your profile."
audience: "PAX"
reviewStatus: "Source-reviewed draft; production UI and deployment timing not fully verified"
topic: "Handbooks"
apps: [slackbot]
handbookQueries: [slack, slackbot, "F3 Nation Slackbot", "Slackbot handbook"]
---

The F3 Nation Slackbot brings workout planning and attendance into your region’s Slack workspace. Start here, then follow the detailed guides for the task in front of you.

[Compare permissions for PAX, Site Qs and Regional Admins](../roles-and-permissions/).

## Quick start: your first workout

1. Switch to your **regional Slack workspace**. Being in F3 Nation Slack is not the same as being in your region’s workspace.
2. Send `/f3-calendar`. A slash command must be sent; selecting a shortcut can open its window directly.
3. Check the date range and AO filters. Open the workout’s **…** menu on desktop or **More** on mobile.
4. Choose **HC** to say you plan to attend, or **Take Q** when you intend to lead an open slot. An HC is not a completed attendance record.
5. If you are the Q, write the preblast before the workout and complete the backblast afterward. Check the date, AO, and PAX before submitting.

Forgot the commands? Mention **@F3 Nation** to get its quick-access buttons. The menu includes Open Calendar, Create Preblast, Help Menu, and Settings; linked users can also see My Stats.

## Pick the right door

| I want to… | Start here | What it does |
| --- | --- | --- |
| Find a workout or take the Q | `/f3-calendar` | Opens the workout calendar |
| Tell PAX what’s coming | `/preblast` | Starts preblast creation |
| Record a completed workout | `/backblast` | Starts a backblast |
| Manage my profile or find settings | `/f3-nation-settings` | Opens settings appropriate to your access |
| Find the quick-access menu | Mention @F3 Nation | Shows buttons in a response visible to you |

A private response from the bot is not a channel announcement. Sending a slash command and publishing a preblast are different actions.

## Find your workout

Use the calendar filters before assuming a workout is missing. Verify the workspace, region, dates, AO, and status. Saved views are useful for your normal week, but can hide the workout you are looking for while traveling.

Open the event menu for actions on that particular date. Check the event details before taking the Q: similar names do not mean the same workout.

- [Calendar views and filters](../calendar-views/)
- [Take the Q](../take-q/)
- [Blank or missing calendar workouts](../../troubleshooting/blank-calendar/)


<div class="annotated-screenshot">
<img src="/media/calendar-filters.png" alt="Form excerpt illustration: Use the calendar filters to narrow the workout list." />
<span aria-hidden="true" class="screenshot-highlight" style="left:4%;top:34%;width:92%;height:17%"></span>
</div>

*Form excerpt illustration: Use the calendar filters to narrow the workout list.*

## HC, Q, and attendance are different

**HC** means you intend to show up. **Q** identifies who leads. **Backblast attendance** records who actually posted. Do not assume an HC creates attendance or that someone absent from your workspace needs a second F3 Nation profile.

Use the workout’s menu to change your commitment. See how to [change Q assignments or step down](../assign-q/). If you can’t change a Q assignment or edit a record, ask the regional helper to check the applicable permissions rather than creating another event.

## Event tags and calendar images

**Events marked Off-The-Books are excluded from generated Slack calendar images.** The tag does not itself hide the event from the interactive Slack calendar list. **Private** is a separate setting; see [Private vs. Off-The-Books](../../admin/slackbot-guide/#private-vs-off-the-books). The event can still exist in the system: absence from an image does not by itself mean a save or refresh failed.

Before choosing Off-The-Books in a supported event-creation/editing flow, understand that it prevents the event from appearing in these generated images. Keep the tag when it accurately describes the event. If it was selected accidentally, ask an Editor or Admin with access to the event to [correct the Event Tag](../../admin/slackbot-guide/#off-the-books-and-calendar-images) and allow the next applicable refresh. Forcing refresh does not override the filter.

[Check an event missing from a Slack calendar image](../../troubleshooting/changes-not-showing/#an-event-is-missing-from-a-slack-calendar-image).

## Before the workout: preblasts

A preblast gives PAX the plan, meeting details, and any gear to bring. Open the event’s **Edit Preblast** action, use `/preblast`, or follow the bot’s reminder button.

If a scheduled workout is missing from the calendar, don’t create a duplicate or apply the **Off-The-Books** tag as a workaround. For a workout outside the regular schedule, see [Create a one-off event with a preblast or backblast](../track-preruns/).

**Send now** publishes immediately. A scheduled preblast waits for the region’s configured day-before sending time. The generic automated preblast is a separate fallback, controlled by regional settings; it is not a universal “12 hours before” guarantee.

- [Write, schedule, and edit a preblast](../preblast/)
- [Change one workout’s start time or location](../change-workout-start/)

## After the workout: backblasts

Record the correct date and AO, Q and Co-Qs, actual attendees, and workout narrative. Look for the person’s existing F3 Nation profile before adding anyone new. Check visiting PAX by name and region.

Keep personal emergency details out of the narrative. Save longer writing elsewhere before closing a Slack window, and confirm submission before assuming it was recorded.

- [Complete a backblast](../backblast/)
- [Find and manage missing backblasts](../missing-backblasts/)
- [Prepare historical backblasts and attendance for import](../import-backblasts/)
- [Give visiting PAX credit](../visiting-pax-attendance/)
- [Investigate missing attendance](../../troubleshooting/missing-stats/)

## Your profile and settings

User Settings includes your username/F3 name, home region, profile picture, start-date override, who brought you to F3, name origin, and your why. Emergency contact information and Downrange access are separate choices: review what you share before saving.

A Slack display name and your F3 Nation profile are not interchangeable. Joining another workspace should not require a second F3 Nation profile.

- [Profile, photo, and personal details](../f3-me-quick-guide/)
- [Emergency information](../emergency-info-two-ways/)
- [One profile across workspaces](../one-profile-many-workspaces/)
- [Reconcile split profiles](../duplicate-profile/)


<div class="annotated-screenshot">
<img src="/media/user-settings.png" alt="Form excerpt illustration: Find your name, home region, and photo in User Settings." />
<span aria-hidden="true" class="screenshot-highlight" style="left:4%;top:19%;width:92%;height:55%"></span>
</div>

*Form excerpt illustration: Find your name, home region, and photo in User Settings.*

## I saved it. Why doesn’t it look different?

First reopen the relevant screen and check the same region, date, and account. A calendar image, an old Slack message, and the interactive calendar are not the same view.

[Check what refreshes, what waits, and what to do next](../../troubleshooting/changes-not-showing/)

## Still stuck?

[Find the right helper or Slack support channel](../../troubleshooting/get-help/).

## Traveling: use Downrange without starting over

Traveling or travelling to another region? Follow [Posting downrange: get a Slack invite to another region](../downrange-slack-invite/) for step-by-step instructions. The destination’s policy determines whether you see a link, request approval, or share your email for an invitation.

Visiting PAX can HC from another region’s calendar. Taking an open Q remotely depends on the destination’s **Take Q from other regions’ calendars** setting. A missing Take Q action does not mean you cannot visit.

## Desktop and phone: same task, different controls

| Task | Desktop | Phone |
| --- | --- | --- |
| Start a slash command | Type the full command and send it | Type the full command and tap Send |
| Open event actions | Look for the event’s **…** menu | Look for **More** |
| Find a missing action | Check the event menu and correct date | Open More; a small display may put actions in a menu |
| Return after changing a record | Close and reopen the relevant view | Close and reopen the relevant view; returning to an old message is not a refresh |

If the bot stays on its loading screen, the source form suggests trying again after roughly **10 seconds** without an updated view. That is guidance for a stalled modal—not a statistics or calendar-image refresh time. Before retrying a submission, check whether the record was already saved to avoid duplicates.


## Welcome an FNG with `/fng`

1. Confirm the person is new, rather than a visiting or returning PAX with an existing F3 Nation profile.
2. Send `/fng` in your regional workspace.
3. Enter the required **First name**, **Last name**, and **Email**. Double-check the email with him: it is used for the Slack invitation.
4. Add an **F3 name** if he has been named; leave it blank otherwise. Add optional cell phone information and choose **Who brought him to F3?** if known.
5. Read the form’s invitation status and select **Create**. Check the outcome before trying again.

### Profile and Slack invitation

For a new email address, the bot creates an F3 Nation profile with this region as his home region. It records you as his **battle buddy**—the person helping him get connected—and separately records whoever you selected as bringing him. If the email already belongs to an F3 Nation profile, the bot leaves that profile unchanged but can still send the regional Slack invitation.

The invitation asks him to join Slack using the same email so his account can link to his F3 Nation profile. Without a usable regional invite link, a profile can still be created but no welcome email is sent. Ask a Regional Admin to check **Downrange** settings; creating the FNG again is not the remedy. If email delivery fails, the bot attempts to DM you the invite link to forward. Check the result before retrying.

### Follow-up until he joins Slack

For a new profile with a recorded battle buddy, the bot sends follow-up Slack DMs to the battle buddy and whoever brought him while he has not joined the regional workspace. If those are the same person, he receives one DM, not two. These messages encourage a personal text or call and include the FNG's contact details and regional invitation link when available. They are not repeated emails to the FNG.

By default, reminders are due after **3, 6 and 9 days**. Regional Admins can change the interval or turn reminders off; see [FNG follow-up settings](../../admin/slackbot-guide/#welcome-messages-and-fng-follow-up). Delivery depends on the scheduled job and successful Slack delivery, not an exact-time guarantee.

When he joins, the Slack welcome process handles his welcome and the bot notifies his recorded contacts. Join reminders stop once his F3 Nation profile is linked to a Slack account in that workspace. Joining under a different, unlinked identity can prevent that recognition; ask support to check the linkage privately rather than creating another profile.

Registering the FNG and recording his workout attendance are separate tasks. Include him in the correct backblast as well. Follow-ups track joining Slack, not returning for another workout. Do not paste his email or phone number into a public workout narrative.

## Strava: connection versus activity

Strava must be enabled and configured for your region, and your own F3 Nation profile must be available. A region enabling the integration does not connect your personal Strava account.

Use the integration’s **Connect** control when offered and review the account authorization. If no recent activities are shown, distinguish an unconnected account from an account that simply has no recent activities. The source explicitly handles both cases.

When editing an activity through the supported form, **Activity Title** allows up to 100 characters and **Activity Description** up to 3,000. Check what you intend to share before submitting. A Strava activity and Nation workout attendance are different records; an activity in Strava alone is not proof your PAX attendance was recorded correctly.


## Calendar controls, one by one

The source-generated member preview exposes these controls when filters are expanded:

| Control | What it is for |
| --- | --- |
| Calendar Images | Opens the generated calendar-image view, separate from the interactive list |
| Show filters / Hide filters | Expands or collapses the filter controls |
| Save view | Saves your preferred view for later calendar visits |
| Nearby regions | Adds nearby regions from the offered list |
| Other regions | Searches for additional regions; the inspected selector starts searching after two characters |
| Filter AOs | Narrows the list to selected AOs |
| Filter Event Types | Narrows the list to types such as Bootcamp, Run, or Ruck |
| Start Search Date | Chooses the starting date for the search |
| Show only open Q slots | Finds events where a Q is needed |
| Show only my events | Narrows the list to your events |
| Special events only | Limits the list to special events |

Check the **Showing** summary after choosing filters. Multiple restrictions can combine to hide an otherwise valid workout. Expand the filters before assuming a record was deleted.

An event row shows its time, workout/AO identity, Q, HC count, and status markers. In the source preview the legend distinguishes **you’re Q**, **you’re going**, **preblast**, and **special event**. These indicate different states, not four kinds of attendance credit.

The event menu changes with the row: an open Q can offer **Take Q**, a noncommitted member can see **HC**, and a committed member can see **Un-HC**. **View Preblast** opens the workout’s preblast path. Only use actions on the date you actually intend to change.


## Source notes

Quick-access buttons and visibility: `apps/slackbot/features/help.py`. Commands and introductory usage: `apps/slackbot/utilities/default_help.json`. Profile fields: `apps/slackbot/features/user.py`. Inspected source revision: `b6564da4`; production deployment and job execution times were not verified.

## Update timing reference

See [update frequencies at a glance](../../troubleshooting/changes-not-showing/#update-frequencies-at-a-glance) for calendar images, profiles, settings, PAX Vault statistics, and scheduled posts. The table distinguishes verified schedules from timing that still needs confirmation.
