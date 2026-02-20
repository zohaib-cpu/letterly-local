Admin Assignment Overview Modal — Short Spec for Cursor AI

Purpose

Build a new admin-only modal that gives a clear overview of a single assignment’s activity, status, dates, and why the status was calculated that way.

Scope

Replace all existing admin “View” actions that open an assignment modal so they open this new modal. Non-admin users must never see this modal.

Entry Points

Trigger from every current admin “View” button for assignments in the student profile, class table view, and assignment history. Reuse existing assignment identifier passed to the old modal.

Permissions

Only users with role ‘admin’ may open the modal. If a non-admin hits the route or component, show a 403 inline state and do not fetch sensitive data.

Data Requirements

Fetch by assignmentId. Return assignment meta, key dates, status breakdown, activity timeline, and computed fields used to justify the status.

Expected fields: assignmentId, title, assignee, course, createdAt, assignedAt, dueAt, submittedAt, gradedAt, status, statusReason, daysUntilDue, daysOverdue, onTrackConfidence, activity[] where each item has at least at, actor, type, details.

Status Logic

Exactly one status is shown. Each status must include a human-readable reason string that references the dates and computed values used.

Overdue: now > dueAt and submittedAt is null. Reason includes daysOverdue where daysOverdue = ceil((now − dueAt) in days).

Due soon: now ≤ dueAt and submittedAt is null and daysUntilDue ≤ 3. Reason includes daysUntilDue where daysUntilDue = ceil((dueAt − now) in days).

On track: submittedAt exists before or on dueAt, or now ≤ dueAt and activity includes meaningful progress in the last 48 hours. Reason references submittedAt or the most recent progress event.

Late but submitted: submittedAt exists and submittedAt > dueAt. Reason includes deltaDays = ceil((submittedAt − dueAt) in days).

Blocked: optional if backend supplies blocked flag. Reason echoes last blocking event details.

Pseudocode:

if not admin: deny
load assignment
if !assignment: show empty state
if submittedAt and submittedAt > dueAt: status = 'Late but submitted'
else if !submittedAt and now > dueAt: status = 'Overdue'
else if !submittedAt and daysUntilDue <= 3: status = 'Due soon'
else if submittedAt or recentProgress(48h): status = 'On track'
else status = 'On track'

Modal Content

Header shows title, assignee, course. Primary badge shows status. Subheader shows dueAt in local time with relative hint like ‘due in 2 days’ or ‘overdue by 1 day’.

Status explanation shows a short sentence like ‘Overdue because dueAt was 2025-08-20 and there is no submission. 2 days overdue.’ Use stable phrasing so AI and humans can parse it.

Key fields panel shows createdAt, assignedAt, dueAt, submittedAt, gradedAt, daysUntilDue or daysOverdue, onTrackConfidence.

Activity timeline shows the last 10 events, most recent first. Include timestamps, actor, type, short details.

Behavior

Open as a modal over the current page. Non-blocking to the parent view. Close returns focus to the invoker button. Loading state shows a spinner with ‘Loading assignment overview’. Error state shows ‘Unable to load assignment’ with a Retry action.

API Contract

GET /api/admin/assignments/{assignmentId}/overview returns the fields listed in Data Requirements. The endpoint performs server-side permission checks for ‘admin’.

Example response:

{
"assignmentId": "a_123",
"title": "Essay 2",
"assignee": {"id":"u_9","name":"Leah Rice"},
"course": {"id":"c_7","name":"English 11"},
"createdAt": "2025-08-10T14:02:00Z",
"assignedAt": "2025-08-11T12:00:00Z",
"dueAt": "2025-08-24T23:59:59Z",
"submittedAt": null,
"gradedAt": null,
"status": "Due soon",
"statusReason": "Due in 2 days based on dueAt 2025-08-24 and no submission",
"daysUntilDue": 2,
"daysOverdue": 0,
"onTrackConfidence": 0.72,
"activity": [
{"at":"2025-08-22T12:10:00Z","actor":"Leah Rice","type":"comment","details":"Asked about rubric"},
{"at":"2025-08-21T16:00:00Z","actor":"System","type":"reminder","details":"Due date reminder sent"}
]
}

UI Notes

Keep layout simple. Left column shows status and reasons. Right column shows key fields. Timeline sits below. All timestamps display in the user’s local timezone with a UTC tooltip. Use accessible labels so screen readers can announce status, reason, and due dates.

Replacement Map

Wherever the old assignment modal is referenced, switch to AdminAssignmentOverviewModal when the viewer is ‘admin’. Keep the old behavior for non-admins.

Testing

Include unit tests for status calculation with edge dates like dueAt today at 23:59. Include integration tests for admin vs non-admin access. Snapshot test the modal with each status.

Acceptance Criteria

All admin “View” buttons open the new modal. Status and reason match the logic above for a fixed set of seeded cases. Non-admins cannot access the API or modal. Dates and computed values are visible and correct. Activity timeline shows the latest ten events.
