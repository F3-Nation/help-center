---
title: "Prepare historical backblasts and attendance for import"
description: "Turn a regional spreadsheet or database export into a CSV with one row per PAX per workout."
audience: "PAX"
reviewStatus: "Draft; awaiting maintainer review"
topic: "Backblasts"
apps: []
---

If your region tracked workouts in a spreadsheet or its own database, prepare a CSV (comma-separated values) file for an administrator to import. **Use one row per PAX per workout**, including the Q and any Co-Qs.

Don’t include PAXminer records. Those are handled during migration. For a single workout already on the calendar, [submit a backblast](../backblast/) instead.

## Build the file

1. Open the [original Backblast Import folder on GitHub](https://github.com/F3-Nation/database-helpers/tree/main/PythonScripts/BackblastImport). Start with `posts_to_import.sample.csv`. Keep the headers exactly as written and replace the sample rows.
2. Match your records to the numeric IDs in F3 Admin. Ask a Nation Admin for help if you need an export to match names to IDs.
3. Fill in the workout details once, then copy them to every row for that workout. Change only `user_id` and `post_type` for each person. Even a difference in the backblast text can split one workout into two.
4. Export the file as a UTF-8 CSV. Check that dates and times still look like the examples below.

## What goes in each column

| Column | What to enter |
| --- | --- |
| `org_id` | **Required.** The AO ID, not the region ID. |
| `location_id` | **Required.** The ID of the place where the workout met. |
| `series_id` | The recurring series ID, if applicable. |
| `start_date` | **Required.** Workout date as `YYYY-MM-DD`, such as `2025-04-12`. |
| `start_time` | Four digits in 24-hour time, such as `0530` for 5:30 a.m. |
| `name` | Workout title. If blank, the importer uses `Imported Event`. |
| `description` | Optional workout description. |
| `backblast` | Optional workout notes. |
| `user_id` | **Required.** The attending PAX’s F3 Nation profile ID. |
| `post_type` | Enter `Q` for exactly one person per workout, `Co-Q` for each Co-Q, and leave it blank for everyone else. Capitalization matters. |

## Example: one workout, three PAX

These three rows record one Q, one Co-Q, and one other attendee. The Q’s row already counts as attendance. Don’t add a second row for him.

```csv
org_id,location_id,series_id,start_date,start_time,name,description,backblast,user_id,post_type
101,202,,2025-04-12,0530,Hill repeats,,Six rounds,301,Q
101,202,,2025-04-12,0530,Hill repeats,,Six rounds,302,Co-Q
101,202,,2025-04-12,0530,Hill repeats,,Six rounds,303,
```

## Check the file before import

- **Missing or multiple Qs:** Check for exactly one uppercase `Q` per workout. A `Co-Q` doesn’t count as the Q. If the Q looks right, compare the workout details across rows.
- **Duplicate attendance:** If the same PAX attended twice on one day at the same AO, location, and series, check the workout names. The duplicate check ignores start time. Use distinct names for genuinely different workouts.
- **Missing IDs:** Check the reported IDs against F3 Admin. Don’t substitute a name or a spreadsheet row number.

Ask the administrator running the import to compare the dry-run summary with your records. For the example above, expect **1 event, 3 attendance records, 1 Q, and 1 Co-Q**. A dry run rolls back the changes. Before saving the import, confirm those workouts aren’t already in F3 Nation. The importer creates new events rather than updating existing ones.

Still need help? [Find your Regional ITQ](../organization-and-itqs/#quick-start-find-someone-who-can-help).
