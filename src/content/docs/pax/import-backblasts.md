---
title: "Prepare historical backblasts and attendance for import"
description: "Turn a regional spreadsheet or database export into a CSV with one row per PAX per workout."
audience: "PAX"
reviewStatus: "Draft; awaiting maintainer review"
topic: "Backblasts"
apps: []
---

:::danger[THIS IS NOT FOR PAXMINER DATA.]
F3 Nation automatically imports PAXminer data when your region migrates. **Do not include PAXminer records, even if you exported them to a spreadsheet.** Importing them again can duplicate workouts and attendance.
:::

Use this process only for workout records your region kept separately in a spreadsheet or regional database.

You need a CSV (comma-separated values) file with **one row per PAX per workout**. If 3 PAX attended the first workout and 8 attended the second, your file should have 11 data rows, plus the header.

[Open the original Backblast Import instructions, sample CSV, and Python script on GitHub](https://github.com/F3-Nation/database-helpers/tree/main/PythonScripts/BackblastImport).

## For the PAX building the import spreadsheet

Start with `posts_to_import.sample.csv`. Replace the sample rows and keep the column names exactly as shown. They’re case-sensitive. Save the file as a UTF-8 CSV.

| Column | What to enter |
| --- | --- |
| `org_id` | **Required.** The [AO ID](https://map.f3nation.com/admin/aos), not the region ID. |
| `location_id` | **Required.** The [location ID](https://map.f3nation.com/admin/locations) for the place where the workout met. |
| `series_id` | The [recurring series ID](https://map.f3nation.com/admin/workouts), if applicable. |
| `start_date` | **Required.** Workout date as `YYYY-MM-DD`, such as `2025-04-12`. |
| `start_time` | Four digits in 24-hour time, such as `0530` for 5:30 a.m. |
| `name` | Workout title. If blank, the importer uses `Imported Event`. |
| `description` | Optional workout description. |
| `backblast` | Optional workout notes. |
| `user_id` | **Required.** The attending PAX’s [F3 Nation profile ID](https://map.f3nation.com/admin/users/all). |
| `post_type` | Enter `Q` for exactly one person per workout, `Co-Q` for each Co-Q, and leave it blank for everyone else. Capitalization matters. |

### Rules for each workout

- Use whole numbers for all IDs. The importer checks them against F3 Nation records and stops if it can’t find a matching ID. Ask a Nation Admin for help matching IDs or getting an export.
- Copy the first eight columns to every row for the same workout. Change only `user_id` and `post_type`. A difference in the time, title, description, or backblast can split a workout into separate events.
- List each PAX only once per workout. For two workouts with the same AO, location, series, and date, use distinct names if anyone attended both. The duplicate check ignores start time.
- Assign exactly one `Q` per workout. A `Co-Q` doesn’t count as the Q. The importer treats anything other than `Q` or `Co-Q` as regular attendance.

### Example: one workout, three PAX

These three rows record one Q, one Co-Q, and one other attendee. The Q’s row already counts as attendance. Don’t add a second row for him.

```csv title="workouts.csv" {1}
org_id,location_id,series_id,start_date,start_time,name,description,backblast,user_id,post_type
101,202,,2025-04-12,0530,Hill repeats,,Six rounds,301,Q
101,202,,2025-04-12,0530,Hill repeats,,Six rounds,302,Co-Q
101,202,,2025-04-12,0530,Hill repeats,,Six rounds,303,
```

## For the administrator running the import

Run the script from the Backblast Import folder with the Python packages listed in `requirements.txt` and database access configured for the target environment. The script loads `.env.staging` or `.env.prod`. The CSV path is required.

### Start with a dry run

By default, the script uses staging and rolls back the changes. Replace `workouts.csv` with the path to your file.

```bash title="Staging · Dry run" wrap "--input_csv"
python import_backblasts.py --input_csv workouts.csv
```

To validate against production without saving changes, specify `--environment prod` and leave off `--commit`:

```bash title="Production · Dry run" wrap "--input_csv" "--environment prod"
python import_backblasts.py --input_csv workouts.csv --environment prod
```

Check the environment and mode printed at startup. If validation stops the import, correct the reported rows or IDs and repeat the dry run.

### Review the import summary

Compare the event and attendance totals, Q and Co-Q counts, number of AOs and locations, and earliest and latest dates with your records. For the example above, expect **1 event, 3 attendance records, 1 Q, and 1 Co-Q**.

The script writes a timestamped log next to the CSV by default. To choose a different log file, add `--log_file backblast_import.log`.

### Save the import

**Check that the workouts aren’t already in the target database.** The importer creates new events rather than updating existing ones. Adding `--commit` saves the changes. Choose only the command for your intended environment.

```bash title="Staging · Save changes" wrap "--input_csv" del="--commit"
python import_backblasts.py --input_csv workouts.csv --commit
```

```bash title="Production · Save changes" wrap "--input_csv" del="--commit" "--environment prod"
python import_backblasts.py --input_csv workouts.csv --environment prod --commit
```

Look for the final confirmation that the import was committed. The summary alone also appears during a dry run.

### Backout plan

After a committed import, keep the matching log and timestamped SQL file next to the CSV. For example, `workouts_backout_20250412_120000.sql` contains commands to delete the imported role assignments, attendance, and events.

A dry run or failed import can also produce a backout file. **Don’t run that file for a transaction that already rolled back.** To undo a committed import, have the database administrator verify the environment, timestamp, and record IDs against the committed run before applying the SQL to that database.

Still need help? [Find your Regional ITQ](../organization-and-itqs/#quick-start-find-someone-who-can-help).
