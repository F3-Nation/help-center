---
title: "Does your region’s website show attendance and related data? Check here for important updates to the attendance API endpoint."
description: "Find out whether your website or custom tool needs an update, and what to share with its maintainer."
audience: "Website and integration owners"
reviewStatus: "Local draft; source and supplied announcement reviewed; production rollout confirmed by maintainer on 2026-12-14"
topic: "Regional administration"
apps: [api]
---

If your website or custom tool gets attendance information directly from F3 Nation, the attendance API change is now live and may require an update. **Share this guide with the person who built or maintains that connection.** You do not need to understand the code examples yourself.

This does not mean every regional website needs changing. The notice concerns custom connections that use the affected attendance API—the service applications use to exchange information with F3 Nation.

The attendance API change is now live in production. If your integration still uses the old request or response format, ask its maintainer to check and update it.

## What website owners should do

1. Ask your website maintainer whether it reads or records F3 attendance using the F3 Nation API.
2. Share the technical checklist below so they can check the connection and test any needed changes.
3. If your site does not use these attendance connections, this particular change may not affect it. Do not replace your API key or change site settings just because you received the email.

## Technical checklist for your maintainer

## Check whether your application is affected

Search your integration for these endpoints, including calls made by shared libraries:

- `POST /v1/attendance`
- `POST /v1/attendance/actual`
- `PATCH /v1/attendance/{attendanceId}/types`
- `GET /v1/attendance/event-instance/{eventInstanceId}`

Also search for `attendanceTypeIds` and `attendanceTypes` in request builders, response models, tests and reporting code. Receiving the notification does not by itself mean your application uses these endpoints.

## Update requests

Replace the `attendanceTypeIds` array with one `attendanceType` string: `pax`, `q`, or `co_q`. Do not send both fields: the inspected implementation rejects a request containing `attendanceTypeIds`.

For example, a Q request changes from this field:

```json
{ "attendanceTypeIds": [2] }
```

to:

```json
{ "attendanceType": "q" }
```

These are field-only examples, not complete requests. Keep the other required fields for the endpoint.

The two POST endpoints allow omission of `attendanceType`, but then use `pax`. Supply the intended type explicitly when recording Q or Co-Q attendance. The PATCH endpoint requires `attendanceType`, even though its URL still ends in `/types`.

## Update response handling

For event-instance attendance reads, consume the record’s single `attendanceType` value instead of expecting an `attendanceTypes` array. Update generated models, deserialization and Q/Co-Q detection together. Do not assume the legacy array remains available.

## Verify before switching

1. Confirm your integration uses the supported contract described above; ask the F3 Nation API maintainers if anything is unclear.
2. Test your integration in an authorized nonproduction environment for PAX, Q and Co-Q records, planned and actual attendance, and response parsing.
3. Check how your application handles validation failures. Do not blindly retry a rejected legacy request or remove its type field just to make it succeed: that could record `pax` instead of the intended leader role.
4. Deploy any needed integration update and monitor errors afterward. Do not create test attendance in production.

If you need help, provide the endpoint, error/status, approximate time and a redacted request example to the API maintainers. Never share your API key, authorization header or personal attendance data in public posts. Replacing an API key does not fix an incompatible request body.
