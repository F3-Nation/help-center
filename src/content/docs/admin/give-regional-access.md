---
title: "Give someone Regional Admin or Editor access"
description: "Choose the correct person, region and application role without changing Slack membership."
audience: "Admin required"
reviewStatus: "Local source-reviewed draft; authenticated workflow not tested"
topic: "Regional administration"
apps: [admin]
---

Use **Manage Access** in F3 Admin to give an existing F3 Nation user an application role for your region. To make someone a Regional Admin, assign **Admin** to the **region**, not just an AO.

This is separate from making someone a Slack workspace admin or assigning a leadership position such as ITQ or Site Q.

For shared logins, [assign a Password Vault role](../password-vault/#give-someone-access) on the region. **Admin** or **Editor** alone won’t give someone access to passwords.

## Before you start

You must have Admin access for the organization whose roles you are changing, directly or through an organization above it. Editor access alone is not enough to grant roles. Choose the narrowest access needed: someone who only edits records may need **Editor**, not **Admin**.

Use the person’s existing F3 Nation profile; do not create another profile just to give access. Confirm their identity and the intended region first.

## Give access

1. Open [F3 Admin](https://admin.f3nation.com/) and sign in.
2. Find the person in **My Users**. Open the row’s menu and choose **Manage Access**. You can also open their user record and choose **Manage Access**; finish or cancel any unrelated profile edits first because switching can lose unsaved progress.
3. In **Roles**, find the intended region’s organization row. If it is not listed, choose **Add organization** and select the region—not the Nation or an individual AO.
4. Select **Admin** to make someone a Regional Admin, or **Editor** when that is the access needed. Preserve other assignments unless you intend to change them.
5. Review the person, organization and selected roles, then select **Manage Access** to save.

<figure>
  <div class="annotated-screenshot">
    <img src="/media/regional-access-example.png" alt="Example Manage Access form for Trailblazer, with separate Example North and Example South region assignments." />
    <span class="screenshot-highlight" style="left: 4%; top: 41%; width: 83%; height: 10%;" aria-hidden="true"></span>
  </div>
  <figcaption>Example: choose the intended region and its Roles control. Add organization adds another assignment row.</figcaption>
</figure>

## Check the result

Reopen **Manage Access** and confirm the role is listed against the correct region. Ask the person to sign in to the intended tool and check the regional controls they need. A saved assignment does not prove that an already-open session has refreshed or that every tool exposes the same controls.

If the region cannot be selected or saving is refused, ask an administrator for that region or an organization above it to check your authority. If the organizations fail to load, reload and try again rather than choosing a different region to get past the error.

For reducing or ending access, see [Remove someone’s regional app access](../remove-regional-access/). For the distinction between tools, see the [handbook’s permissions section](../slackbot-guide/#permissions-who-administers-what).

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
