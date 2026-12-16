---
title: "Rename a region"
description: "Change a region’s name in F3 Admin without creating a new record or replacing its Slack workspace connection."
audience: "Editor or admin required"
reviewStatus: "Source-reviewed draft; authenticated changes not tested"
topic: "Regional administration"
apps: [admin, slackbot]
---

If only the name is changing, edit the existing region in F3 Admin. **Add Region** creates a separate record with a different ID.

A rename keeps the region’s ID. The existing Slack workspace connection uses that ID, not the region name. Changing the name alone leaves the connection and past workout records in place. It doesn’t rename the Slack workspace or move any AOs (Areas of Operations).

## Change the region name

You need **Editor** or **Admin** access for the region in F3 Admin, either directly or through a parent organization. Slack workspace admin access alone isn’t enough.

1. Sign in to [Regions in F3 Admin](https://admin.f3nation.com/regions).
2. Search for the current name and select the region’s row.
3. In **Edit Region**, note the **ID** so you can confirm the same record afterward.
4. Change **Name** only. Leave **Area or Territory** and **Status** unchanged.
5. Select **Save Changes**.

## Check the result

Search for the new name and reopen the region. Confirm the **ID** matches the one you noted. If you use Slackbot, check a familiar workout in the existing workspace. If you can’t save, ask a regional admin to [check your access](../give-regional-access/) rather than adding another region.

If some AOs are leaving, follow [Split a region](../split-region/) for the separate steps to move them.

Still need help? [Find your Regional ITQ](../../pax/organization-and-itqs/#quick-start-find-someone-who-can-help).
