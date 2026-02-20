# Assignment Status Logic

This document summarizes where and how assignment status is determined/updated in the backend, and how the frontend consumes it.

## Status Types (Source of Truth)
- Enum: `ASSIGNMENT_OVERALL_STATUS_TYPE` (`src/assignments/constants/assignment-overall-status-type.constant.ts`)
  - Draft/Feedback rounds: `DRAFT_1`..`DRAFT_7`, `FEEDBACK_1`..`FEEDBACK_7`
  - Other: `NOT_STARTED`, `PROCESSING`, `COMPLETED`, `TO_BE_PUBLISHED`, `PUBLISHED`, `PLAGIARIZED`
- Stored on entity: `AssignmentStatus.assignmentOverallStatusType`
- Related submission state: `AssignmentStatus.submissionStatusType`

## Where Status Is Set/Updated

### 1) Submission creation (student/coach) — sets next Draft/Feedback round
File: `src/assignments/services/submission/submission.service.ts`
- Method: `create(organization, assignment, _classInstance?, _classTopic?)`
- Logic:
  - Determines current round via `getCurrentRoundFromAssignment(assignment)` (from latest submission).
  - If student creates a submission: sets `submissionType` to `DRAFT_{currentRound + 1}` and updates
    `AssignmentStatus.assignmentOverallStatusType = DRAFT_{currentRound + 1}` immediately.
  - If coach creates feedback: sets `submissionType` to `FEEDBACK_{max(currentRound, 1)}` and updates `AssignmentStatus`:
    - `assignmentOverallStatusType = DRAFT_{currentRound}` (coach feedback closes previous draft round)
  - Also updates: `latestSubmission` or `latestFeedback` on `AssignmentStatus` accordingly.

### 2) Submission update — content/attachments/grades/KPs only
File: `src/assignments/services/submission/submission.service.ts`
- Method: `update(...)`
- Logic: Does not directly set overall status; manages content, attachments, grades, knowledge points on the in-progress item.

### 3) Submission submit — finalizes current item and sets overall status
File: `src/assignments/services/submission/submission.service.ts`
- Method: `submit(organization, user, assignment, submitSubmissionDto, ...)`
- Key branches set `assignmentOverallStatusType` and `overallSubmissionStatusType`:
  - If `feedbackComplete` (coach completed feedback):
    - `assignmentOverallStatusType = COMPLETED`
    - `overallSubmissionStatusType = COMPLETE`
  - Else if `readyToBePublished`:
    - `assignmentOverallStatusType = TO_BE_PUBLISHED`
    - `overallSubmissionStatusType = FEEDBACK_RECEIVED`
  - Else if `plagiarized`:
    - `assignmentOverallStatusType = PLAGIARIZED`
    - `overallSubmissionStatusType = COMPLETE`
  - Else (normal flow):
    - If student submitted a draft round `n`: 
      - `assignmentOverallStatusType = DRAFT_{n}`
      - `overallSubmissionStatusType = SUBMITTED`
    - If coach submitted feedback round `n`:
      - `assignmentOverallStatusType = FEEDBACK_{n}`
      - `overallSubmissionStatusType = FEEDBACK_RECEIVED`
- Always updates `latestSubmission` or `latestFeedback` accordingly and closes the item.

### 4) AI pipeline — processing and automatic feedback
File: `src/assignments/services/submission/submission-ai.service.ts`
- Methods and effects:
  - `processSubmission(submission, ...)`:
    - Sets `assignmentOverallStatusType = PROCESSING` while AI runs.
    - If feedback already exists for current round: marks processed and sets `assignmentOverallStatusType = DRAFT_{round}`.
    - After saving new AI feedback: sets `latestFeedback` and `assignmentOverallStatusType = DRAFT_{round}` (indicating the draft round is now closed by feedback).
  - `processFailedSubmission(...)`:
    - Creates/saves feedback; sets `assignmentOverallStatusType = DRAFT_{round}` and marks processed.
  - `cleanupSubmissions()`:
    - For stuck processing; resets submission to submitted and sets `assignmentOverallStatusType = DRAFT_{round}`.

### 5) WordPress publish — marks Published
File: `src/documents/services/document-publish/document-publish.service.ts`
- Method: `publishSubmissionToWordPress(organization, submissionId)`
- After successful publish:
  - Sets `Submission.published = true`.
  - Finds the `AssignmentStatus` that references this submission (as latestSubmission or latestFeedback) and sets
    `assignmentOverallStatusType = PUBLISHED`.

### 6) Enrollment — initial status
File: `src/assignments/services/assignment/assignment-status.service.ts`
- Method: `enrollUserToAssignment(...)`
- Sets initial `AssignmentStatus` for student+assignment to:
  - `submissionStatusType = NOT_STARTED`
  - `assignmentOverallStatusType = NOT_STARTED`

## Where Status Is Read/Derived for UI

### A) Status matrix for Admin class topic view
File: `src/assignments/services/submission/submission.service.ts`
- Method: `getStudentAssignmentStatusMatrix(organization, classId, classTopicId, requestDto)`
- Data sources:
  - Reads `AssignmentStatus.assignmentOverallStatusType.displayText` as primary status string.
  - Cross-checks latest submission flags to override when necessary:
    - If latest submission `plagiarized` → status = `Plagiarized`
    - Else if `published` → `Published`
    - Else if `readyToBePublished` → `To Be Published`
    - Else if `feedbackComplete` → `Completed`
- Returns matrix including `status`, `hasSubmission`, `feedbackComplete`, `latestSubmissionAt`, `submissionCount`.

## Frontend Usage (Display Only)
- File: `letterly-frontend/src/components/pages/admin/admin-organization-class/partials/student-assignment-chart.tsx`
  - Consumes the status matrix and displays status per cell.
  - Sorts by a fixed order: Not Started → Draft 1 → Feedback 1 → Draft 2 → ... → Completed → To Be Published → Published → Plagiarized.
- File: `letterly-frontend/src/utils/get-badge-variant.ts`
  - Maps status strings to badge styles (colors) for Draft/Feedback rounds and terminal states.

## Notes
- Round computation:
  - `getCurrentRoundFromAssignment(assignment)` returns latest submission round or 0.
  - Student draft creation increments `currentRound + 1`; coach feedback uses `max(currentRound, 1)`.
- Multi-tenant/role constraints control who can create/submit/update and thus affect status transitions.

## Frontend Displays Referencing Status

### Activity History (Admin → Organization Activity History → All Assignments tab)
- File: `letterly-frontend/src/components/pages/admin/admin-organization-activity-history/partials/tab-all-assignments/columns.tsx`
- Display logic:
  - Reads `row.original.assignment.assignmentStatus.assignmentOverallStatusType.displayText`
  - Displays as a badge via `get-badge-variant(displayText)`
- Backend feed:
  - Comes from submission list endpoint that joins `AssignmentStatus → AssignmentOverallStatusType.displayText`
  - The display text aligns with the enum transitions documented above

### Student Assignment Matrix (Admin → Class → Student Assignment Overview chart)
- Files:
  - Backend: `src/assignments/services/submission/submission.service.ts#getStudentAssignmentStatusMatrix`
  - Frontend component: `letterly-frontend/src/components/pages/admin/admin-organization-class/partials/student-assignment-chart.tsx`
- Backend logic:
  - Returns `statusMatrix: { studentId, assignmentId, status, hasSubmission, feedbackComplete, latestSubmissionAt, submissionCount }[]`
  - `status` is `AssignmentStatus.assignmentOverallStatusType.displayText` (no runtime overrides), to remain consistent with Activity History
- Frontend display:
  - Per cell status is read from `statusMatrix` and rendered as a badge via `get-badge-variant(status)`
  - Sorting for a given assignment column uses the fixed order:
    - `Not Started` → `Draft 1` → `Feedback 1` → `Draft 2` → `Feedback 2` → `Draft 3` → `Feedback 3` → `Completed` → `To Be Published` → `Published` → `Plagiarized`
  - Summary badges per student/assignment aggregate counts by the `status` string
- Implication:
  - Any change to enum labels or overrides should be reflected in both the backend display text and `get-badge-variant` mapping to keep colors and sorting consistent
