---
title: "Remove someone’s regional app access"
description: "Remove or reduce an application role while preserving the person’s F3 Nation profile and attendance history."
audience: "Admin required"
reviewStatus: "Local source-reviewed draft; authenticated workflow not tested"
topic: "Regional administration"
apps: [admin]
---

Use **Manage Access** in F3 Admin to remove an organization role. **Do not delete the person’s F3 Nation profile** to revoke regional administration access.

Removing an app role is separate from removing Slack membership, changing the Slack workspace admin role, or ending a leadership position. Review those separately when handing over a responsibility.

If the person also has access to shared passwords, [review their Password Vault roles](../password-vault/#remove-access). Removing access doesn’t change passwords they’ve already copied.

## Before you start

You must have Admin access for the organization where the role is being removed, directly or through an organization above it. Editor access alone is not enough. Confirm the right person, region and role.

Before removing your own Admin access, arrange for another authorized administrator to maintain the region. Do not assume you can restore your own access afterward.

## Remove or reduce access

1. Open [F3 Admin](https://admin.f3nation.com/) and sign in.
2. Find the person in **My Users**, open the row’s menu and choose **Manage Access**. Alternatively, open their user record and choose **Manage Access**; finish or cancel unrelated profile edits first.
3. In **Roles**, locate the correct region’s organization row and deselect the role being removed, such as **Admin**. Leave unrelated roles and organizations unchanged.
4. If all assignments on that organization should be removed, use its **Remove organization** control. This removes the assignments from this access form; it does not delete the region itself.
5. If the person should keep editing access but no longer administer the region, select **Editor** and remove **Admin** for that region.
6. Check the resulting assignments, then select **Manage Access** to save.

<figure>
  <div class="annotated-screenshot">
    <img src="/media/regional-access-example.png" alt="Example Manage Access form for Trailblazer, with separate Example North and Example South region assignments." />
    <span class="screenshot-highlight" style="left: 54%; top: 42%; width: 39%; height: 8%;" aria-hidden="true"></span>
  </div>
  <figcaption>Example: the × beside Admin removes that role; the far-right × removes that organization’s assignments.</figcaption>
</figure>

## Check the result

Reopen the access form and confirm the removed role is no longer assigned directly to that region. Ask the person to check access in the affected tool after signing in again; do not assume an already-open session proves whether removal has taken effect.

If the person still has access, check for an Admin assignment on an organization above the region. Removing a direct regional assignment does not remove access inherited from a higher-level assignment. Ask an administrator authorized for that higher-level organization to review it; do not remove unrelated assignments as a workaround.

If you cannot change the assignment, contact an administrator with the required organizational scope. Do not delete the user, change their home region, or create a second profile to work around access controls.

For granting access, see [Give someone Regional Admin or Editor access](../give-regional-access/). For the difference between app access, Slack administration and leadership titles, see the [handbook’s permissions section](../slackbot-guide/#permissions-who-administers-what).

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
