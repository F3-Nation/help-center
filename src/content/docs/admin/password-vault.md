---
title: "Turn on the Password Vault and manage regional access"
description: "Enable your region’s collection in F3 Admin, assign Password Reader or Password Manager and remove access."
audience: "Editor or admin required"
reviewStatus: "Password Vault guidance reviewed; authenticated procedures not tested"
topic: "Regional administration"
apps: [admin]
---

[← Back to the Password Vault handbook](../../pax/password-vault/)

In [F3 Admin](https://admin.f3nation.com/), turning on the vault creates a shared collection for the region. **It doesn’t give you access to the passwords.** You need a vault role on that region, even if you’re a Regional Admin.

## Turn on the vault

You need **Editor** or **Admin** access for the region, directly or through a parent organization. When you enable the vault, people who already have a vault role on the region can gain access.

<section class="visual-walkthrough" aria-label="Enable the vault in F3 Admin">
<p class="walkthrough-label">F3 Admin · Desktop</p>
<ol>
<li>
<div class="walkthrough-instruction">
<span class="walkthrough-number" aria-hidden="true">01</span>
<h3>Find your region</h3>
<p>Open <strong>Regions</strong>, search by name and select the matching row. Check the area before you continue.</p>
</div>
<a href="/media/region-admin-find.png">
<span class="annotated-screenshot">
<img src="/media/region-admin-find.png" alt="Regions search with the Example Valley row and its area." />
<span class="screenshot-highlight" aria-hidden="true" style="left:2.5%;top:64%;width:33%;height:10%"></span>
</span>
<span class="walkthrough-image-link">View the full Regions list</span>
</a>
</li>
<li>
<div class="walkthrough-instruction">
<span class="walkthrough-number" aria-hidden="true">02</span>
<h3>Confirm and save</h3>
<p>In <strong>Edit Region</strong>, check <strong>Password vault</strong>, select <strong>Turn on</strong>, then select <strong>Save Changes</strong> on the region form.</p>
</div>
<a href="/media/password-vault-turn-on-vault.png">
<span class="annotated-screenshot">
<img src="/media/password-vault-turn-on-vault.png" alt="Turn on the password vault? dialog explaining that the change takes effect when you save the region." />
<span class="screenshot-highlight" aria-hidden="true" style="left:78%;top:72%;width:19%;height:21%"></span>
</span>
<span class="walkthrough-image-link">View the full confirmation</span>
</a>
</li>
</ol>
</section>

Reopen the region and check that **Password vault** is selected. The next successful sync creates the collection if needed. If nobody has a vault role yet, assign one below.

## Give someone access

You need **Admin** access for the region, directly or through a parent organization. **Editor** alone can’t grant or remove roles. Vault roles are assigned to a region, not an AO or a parent organization. They don’t grant access to F3 Admin.

| Regional role | What the person can do |
| --- | --- |
| **Password Reader** | View and copy all logins in the collection. |
| **Password Manager** | Also add, edit and delete logins. |

1. In **My Users** or **All Users**, find the existing F3 Nation profile. Open the row menu and select **Manage Access**.
2. Under **Roles**, find the region or select **Add organization** and choose the region. [See where the region and roles appear](../give-regional-access/#give-access).
3. Select the vault role. Keep unrelated roles in place. If both vault roles are selected, **Password Manager** wins.
4. Select **Manage Access** to save. Reopen the form and check the assignment on the correct region.

Access normally updates hourly. New members should look for an [invitation and confirmation](../../pax/password-vault/). Existing members can gain another collection without creating a second account.

## Remove access

Removing someone’s access won’t change any passwords they’ve already copied. [Review affected logins](../../pax/password-vault-logins/#when-someone-leaves) during the handoff.

1. Open **Manage Access** for the person and find the region under **Roles**.
2. Clear both vault roles if present. To keep read-only access, leave only **Password Reader** selected among the vault roles.
3. Select **Manage Access** and reopen the form to confirm the change.

When the change syncs, a member without either role loses access to that collection. Losing the last active regional grant removes a regular member from the vault organization. Restoring access later triggers a new invitation.

## Turn off the vault

When the change syncs, everyone who relies on this region’s vault roles loses access to its collection. It doesn’t delete the saved passwords. Check who still has vault roles before turning it back on: those assignments can restore access.

In **Regions**, open the region, clear **Password vault**, select **Turn off**, then select **Save Changes**. Reopen the region to verify the box is clear. [Understand access-loss emails](../../troubleshooting/password-vault/#nobody-can-see-the-passwords).

## Still need help?

[Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
