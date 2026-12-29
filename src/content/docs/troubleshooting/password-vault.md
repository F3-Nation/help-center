---
title: "Get help with Password Vault invitations and missing logins"
description: "Check a missing collection, an expired invite, a forgotten master password or a lost access email."
audience: "PAX"
reviewStatus: "Password Vault guidance reviewed; authenticated procedures not tested"
topic: "Troubleshooting"
apps: []
---

**Signed in but the vault looks empty?** The account creation email isn’t confirmation that you can see your region’s logins. Look for the separate [membership confirmation](../../pax/password-vault/#join-your-first-region).

## Missing invitation or region

1. Check that you’re using the email address that received the invitation. If you never received one, check the email on [your F3 Nation profile](../../pax/f3-me-quick-guide/) and look in that inbox.
2. Allow time for the next hourly access check. If the collection is still missing after a couple of hours, ask your [Regional Admin](https://apps.f3nation.com/org/) to verify that [the vault is enabled and your role is on the correct region](../../admin/password-vault/).
3. If you already have access to another region, check for the new collection in your existing account. If only one login is missing, ask a **Password Manager** to [check where it was saved](../../pax/password-vault-logins/#add-or-edit-a-login).

## Invitation not accepted because two-step login is required

Your account was created, but you haven’t joined the organization yet. [Set up two-step login](../../pax/password-vault-two-step-login/#joining-an-organization-that-requires-it), then ask the person who invited you to resend the invitation. Open the new link and sign in to accept it.

## Nobody can see the passwords

When a confirmed member loses access but others still have vault roles, the **lost access** email goes to regional Password Managers, or Regional Admins if there are no managers. [Review the affected accounts](../../pax/password-vault-logins/#when-someone-leaves).

If nobody has a vault role left or the vault was turned off, Regional Admins may receive a **nobody can see its passwords** email instead. The passwords are still there. To restore access, [check the region setting and assign a vault role](../../admin/password-vault/).

## When to contact Nation IT

Email [F3 Nation IT](mailto:it@f3nation.com) if your invitation expired, you forgot your master password, or you lost both your [two-step login device and recovery code](../../pax/password-vault-two-step-login/). Nation IT can resend an invitation or help reset a master password. A reset doesn’t erase the region’s logins.

## Report a security concern

Email [F3 Nation IT privately](mailto:it@f3nation.com) with what happened, the steps you took, why it concerns you and how to reach you. Don’t post the issue in Slack, try to open someone else’s passwords or send passwords, invitation links or recovery codes.

For a flaw in the software itself, use the Vaultwarden project’s private security reporting process for server issues or [Bitwarden’s disclosure process](https://bitwarden.com/help/vulnerability-disclosure/) for its apps and browser extensions.

## Still need help?

[Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).

[← Back to the Password Vault handbook](../../pax/password-vault/)
