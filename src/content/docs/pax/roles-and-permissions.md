---
title: "F3 roles and permissions: Who can do what?"
description: Compare what PAX, Site Qs and Regional Admins can do in Slack and when you need access to F3 Admin.
audience: PAX
reviewStatus: Source-reviewed draft; live permissions not tested
topic: F3 organization
apps: [slackbot, admin]
---

A **Site Q** can change one future workout in Slack. To change the repeating schedule in Slack, you need a **Regional Admin**. Select a task below for instructions.

## Slackbot permissions

Use the F3 Nation Slackbot in the Slack workspace of the region hosting the workout. **No** means the role alone isn’t enough. Q and Co-Q refer to the leaders assigned to that workout.

<div class="role-comparison">

| Task | PAX | Site Q | Regional Admin |
| --- | :---: | :---: | :---: |
| [View the calendar](../calendar-views/) | Yes | Yes | Yes |
| [Take an open Q slot](../take-q/) | Yes | Yes | Yes |
| [Change one future workout’s start time or location](../change-workout-start/) | Q or Co-Q | Yes | Yes |
| [Assign or replace someone else as Q or Co-Q](../assign-q/) | No | Yes | Yes |
| [Close or reopen one workout](../../admin/close-workout/) | No | Yes | Yes |
| [Edit a locked backblast](../backblast/) | Q, Co-Q or original poster | Yes | Yes |
| [Follow up on missing backblasts](../missing-backblasts/) | No | Yes | Yes |
| [Create a recurring schedule](../../admin/create-recurring-event/) | No | No | Yes |
| [Change a recurring schedule](../../admin/edit-recurring-event/) | No | No | Yes |
| [Assign or remove a Site Q](../../admin/leadership-assignments/) | No | No | Yes |
| [Manage regional settings](../../admin/slackbot-guide/#settings-menu-where-each-option-belongs) | No | No | Yes |

</div>

**Site Q** is the position for an AO, sometimes called AOQ. It’s different from taking the Q for one date. To change the Site Q in **SLT Settings**, select the AO and wait for its position list to refresh before changing names.

## F3 Admin and Nation-level access

On the F3 Admin website, access depends on your role and the organization it covers. For example, an **Editor** or **Admin** for an AO can [change its Site Q in F3 Admin](../../admin/leadership-assignments/#in-f3-admin). Being a Site Q or a Slack workspace admin doesn’t grant that access.

An Admin role at the Nation level can apply to organizations below it in F3 Admin. Slackbot checks for **Admin** on the region itself when you open regional settings. If you need [regional access](../../admin/give-regional-access/), check which organization your role covers.

## Password Vault access

**Admin** or **Editor** access alone doesn’t let you read shared passwords. A **Password Reader** can view the region’s shared logins. A **Password Manager** can also add and edit them. An Admin can [assign a vault role for the region](../../admin/password-vault/#give-someone-access).

Still need help? [Find your Regional ITQ](../organization-and-itqs/#quick-start-find-someone-who-can-help).
