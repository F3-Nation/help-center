---
title: "Admin quick guide: choose the right management screen"
description: "Choose the right screen for users, workouts, locations, and regional leadership."
audience: "Editor or admin required"
reviewStatus: "Public pages and/or repository reviewed; authenticated flows not tested"
topic: "Regional administration"
---

<span class="permission-pill">Editor or admin required</span>

Need to update regional records? Start with the right screen, check your scope, and confirm the record before making changes.

## Choose your screen

1. Open [admin.f3nation.com](https://admin.f3nation.com) and sign in with the account that has the required editor or admin assignment.
2. Use My Users for users in your scope. Check the exact person and home region before editing; All Users visibility does not imply permission to edit everyone.
3. Use Locations for physical venues, Events for workout definitions, and Event instances for individual dates. Check whether you intend one date or a recurring change before saving.
4. Use Positions for leadership assignments and the organization screens for the appropriate part of the hierarchy.
5. Use Requests to review submitted changes where your permissions allow. API Keys is an admin tool, not needed for ordinary PAX tasks.
6. For Slack channels, welcome messages, and posting settings, use the Nation app’s Slack settings; do not assume the Admin portal replaces them.

:::caution
Available screens and editable records depend on role and organization. Never grant broader access just to work around a locked field.
:::

## Read-only profiles and single-date locations

A read-only user profile shows an explanation at the top of the form. Read that explanation before requesting access: profile editing follows the user’s home-region scope, not simply the region whose Admin screen you opened. Locked text fields can still be selected and copied; that does not make them editable.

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

## Annual review

Use [the annual-review guide](../annual-review/) to find records due for review and record **Last Annual Review** dates on locations and events. The public due list does not require sign-in; editing records still requires the appropriate organization scope.

## Helpful links

- [F3 Nation Admin](https://admin.f3nation.com/)
