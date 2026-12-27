---
title: "F3 Admin quick guide: choose the right management screen"
description: "Choose the right screen for users, workouts, locations, and regional leadership."
audience: "Editor or admin required"
reviewStatus: "Public pages and/or repository reviewed; authenticated flows not tested"
topic: "Regional administration"
apps: [admin]
---


Need to update regional records? Start with the right screen, check your scope, and confirm the record before making changes.

## Choose your screen

1. Open [admin.f3nation.com](https://admin.f3nation.com) and sign in with the account that has the required Editor or Admin assignment.
2. Use My Users for users in your scope. Check the exact person and home region before editing; All Users visibility does not imply permission to edit everyone.
3. Use Locations for physical venues, Events for workout definitions, and Event instances for individual dates. Check whether you intend one date or a recurring change before saving.
4. Use Positions for leadership assignments and the organization screens for the appropriate part of the hierarchy. See [Rename a region](../rename-region/) or [Split a region (starfish)](../split-region/).
5. Use Requests to review submitted changes where your permissions allow. API Keys is an admin tool, not needed for ordinary PAX tasks.
6. For Slack channels, welcome messages, and posting settings, use the F3 Nation Slackbot settings rather than F3 Admin.

:::caution
Available screens and editable records depend on role and organization. Never grant broader access just to work around a locked field.
:::

## Read-only profiles and single-date locations

A read-only user profile shows an explanation at the top of the form. Read that explanation before requesting access: profile editing follows the user’s home-region scope, not simply the region whose F3 Admin screen you opened. Locked text fields can still be selected and copied; that does not make them editable.

<div class="annotated-screenshot">
<img src="/media/admin-readonly-profile.png" alt="View User form with a read-only profile explanation and example name fields." />
<span aria-hidden="true" class="screenshot-highlight" style="left:3%;top:23%;width:94%;height:23%"></span>
<span aria-hidden="true" class="screenshot-highlight" style="left:51%;top:51%;width:44%;height:21%"></span>
</div>

*Read the access explanation first. Locked text fields can still be selected and copied.*

When selecting a location for one **Event instance**, use its displayed address to distinguish locations with the same name. Confirm you are editing the individual workout date rather than moving its entire recurring schedule.

<div class="annotated-screenshot">
<img src="/media/admin-location-address-picker.png" alt="Location picker excerpt showing two Example Park choices with different example street addresses." />
<span aria-hidden="true" class="screenshot-highlight" style="left:2%;top:33%;width:96%;height:64%"></span>
</div>

*Use the address to distinguish locations with the same name.*

## Manage shared passwords

Use **Regions** to [turn on the Password Vault](../password-vault/#turn-on-the-vault) and **Manage Access** to [assign vault roles](../password-vault/#give-someone-access). Turning on the vault doesn’t give you access to its passwords.

## Annual review

Use [the annual-review guide](../annual-review/) to find records due for review and confirm location and event details with **Is everything accurate?**. The public due list does not require sign-in; editing records still requires the appropriate organization scope.

## Keep the place and the workout distinct

Use the [workout glossary](../../pax/workout-glossary/) to distinguish the AO, location, recurring series and individual workout date. Before adding records, check whether the AO or location already exists. Another meeting day does not necessarily mean another physical venue.

Use the location’s **Description** for arrival instructions: the entrance, parking area, and exact meeting point. For example: “Meet at the east entrance, beside the playing field.” Check the coordinates as well as the street address; a campus address alone may lead visitors to the wrong entrance.

Keep workout expectations in the event information: the activity and equipment a visitor should bring. Write for someone new to F3, without unexplained local shorthand. Keep times in the schedule fields rather than repeating them in notes that can become outdated.

For a one-date move, use **Event instances**, not a change to the whole recurring workout. For a different regular weekday, follow [Change a recurring workout’s weekday](../edit-recurring-event/). Do not assume changing an AO’s region safely transfers every associated event and location; confirm the affected records and organization scope before planning a move.

Application access is separate from leadership titles. Use **Manage Access** to [give someone Regional Admin or Editor access](../give-regional-access/) or [remove or reduce regional access](../remove-regional-access/).

## Helpful links

- [F3 Admin](https://admin.f3nation.com/)

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
