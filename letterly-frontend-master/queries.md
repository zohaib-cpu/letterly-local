# Letterly Database Query Examples

This file contains useful SQL queries for analyzing the Letterly educational platform data. Each query includes documentation on how to modify and expand it for different use cases.

## 1. Recent Knowledge Points Used in Feedback

**Purpose**: Find knowledge points that were actually used in feedback for a specific assignment.

```sql
-- Get recent knowledge points that were actually used in feedback
SELECT
    fkp.id as feedback_knowledge_point_id,
    fkp.feedback as feedback_text,
    fkp.grade as grade,
    fkp."paragraphNumber" as paragraph_number,
    kp.id as knowledge_point_id,
    kp.code as knowledge_point_code,
    kp."knowledgePointName" as knowledge_point_name,
    kp."createdAt" as knowledge_point_created_at,
    a.id as assignment_id,
    a."assignmentName" as assignment_name,
    u.id as student_id,
    u."cognitoUsername" as student_username,
    u."firstName" as student_first_name,
    u."lastName" as student_last_name,
    s."submissionAt" as submission_date,
    s."createdAt" as submission_created_at
FROM feedback_knowledge_point fkp
JOIN knowledge_point kp ON fkp."knowledgePointId" = kp.id
JOIN submission s ON fkp."submissionId" = s.id
JOIN assignment a ON s."assignmentId" = a.id
JOIN "user" u ON s."studentId" = u.id
WHERE a.id = 23 ;
```

**How to expand this query:**

- **Time filtering**: Add `AND s."createdAt" >= NOW() - INTERVAL '30 days'` to get recent feedback
- **Grade filtering**: Add `AND fkp.grade >= 7` to see only high-quality feedback
- **Student filtering**: Add `AND u."firstName" = 'John'` to filter by specific students
- **Knowledge point classification**: JOIN with `knowledge_point_classification` table to group by type
- **Organization filtering**: Add organization context through class_topic relationships
- **Multiple assignments**: Change `WHERE a.id = 23` to `WHERE a.id IN (23, 24, 25)` for multiple assignments

## 2. Complete Submission Details

**Purpose**: Get comprehensive submission information including all related data for a specific assignment.

```sql
-- Get all submissions for assignment ID 23
SELECT
    s.id as submission_id,
    s."submissionAt" as submission_date,
    s."createdAt" as submission_created_at,
    s."updatedAt" as submission_updated_at,
    s."feedbackDue" as feedback_due,
    s.closed as is_closed,
    s.plagiarized as is_plagiarized,
    s."plagiarizedDate" as plagiarized_date,
    s."readyToBePublished" as ready_to_be_published,
    s."readyToBePublishedAt" as ready_to_be_published_at,
    s."publishingDenied" as publishing_denied,
    s."publishingDeniedAt" as publishing_denied_at,
    s.published as is_published,
    s."publishedAt" as published_at,
    s."notPublished" as not_published,
    s."notPublishedAt" as not_published_at,
    s.processing as is_processing,
    s."processingStartedAt" as processing_started_at,
    s."feedbackComplete" as feedback_complete,
    s."processingAttempts" as processing_attempts,
    a.id as assignment_id,
    a."assignmentName" as assignment_name,
    a."assignmentInstructions" as assignment_instructions,
    a."assignmentDescription" as assignment_description,
    a."dueDate" as assignment_due_date,
    a."createdAt" as assignment_created_at,
    u.id as student_id,
    u."cognitoUsername" as student_username,
    u."firstName" as student_first_name,
    u."lastName" as student_last_name,
    u."fullUserName" as student_full_name,
    u."userEmailId" as student_email_id,
    st.id as submission_type_id,
    st."submissionTypeName" as submission_type_name,
    st.code as submission_type_code,
    sst.id as submission_status_type_id,
    sst."submissionStatusTypeName" as submission_status_type_name,
    sst.code as submission_status_type_code,
    org.id as organization_id,
    org."organizationName" as organization_name
FROM submission s
JOIN assignment a ON s."assignmentId" = a.id
JOIN "user" u ON s."studentId" = u.id
LEFT JOIN submission_type st ON s."submissionTypeId" = st.id
LEFT JOIN submission_status_type sst ON s."submissionStatusTypeId" = sst.id
LEFT JOIN organization org ON s."organizationId" = org.id
WHERE a.id = 23
  AND s."deletedAt" IS NULL  -- Exclude soft-deleted submissions
ORDER BY s."createdAt" DESC;
```

**How to expand this query:**

- **Status filtering**: Add `AND s.published = true` to see only published submissions
- **Date range**: Add `AND s."createdAt" BETWEEN '2024-01-01' AND '2024-12-31'` for specific date ranges
- **Student filtering**: Add `AND u."userTypeId" = 1` to filter by student type
- **Organization filtering**: Add `AND org.id = 5` to filter by specific organization
- **Submission type**: Add `AND st."submissionTypeName" = 'Draft'` to filter by submission type
- **Performance metrics**: Add `AND s."processingAttempts" > 3` to find problematic submissions
- **Feedback status**: Add `AND s."feedbackComplete" = true` to see completed feedback

## 3. Simplified Submission and Assignment Info

**Purpose**: Get basic submission and assignment information without user or organization details.

```sql
-- Get all submissions for assignment ID 23 (submission and assignment info only)
SELECT
    s.id as submission_id,
    s."submissionAt" as submission_date,
    s."createdAt" as submission_created_at,
    s."updatedAt" as submission_updated_at,
    s."feedbackDue" as feedback_due,
    s.closed as is_closed,
    s.plagiarized as is_plagiarized,
    s."readyToBePublished" as ready_to_be_published,
    s.published as is_published,
    s."feedbackComplete" as feedback_complete,
    s.processing as is_processing,
    a.id as assignment_id,
    a."assignmentName" as assignment_name,
    a."assignmentInstructions" as assignment_instructions,
    a."assignmentDescription" as assignment_description,
    a."dueDate" as assignment_due_date,
    a."createdAt" as assignment_created_at
FROM submission s
JOIN assignment a ON s."assignmentId" = a.id
WHERE a.id = 23
ORDER BY s."createdAt" DESC;
```

**How to expand this query:**

- **Performance analysis**: Add `COUNT(*)` and `GROUP BY` to analyze submission patterns
- **Date formatting**: Use `TO_CHAR(s."submissionAt", 'MM/DD/YY HH12:MI AM')` for formatted dates
- **Status aggregation**: Add `COUNT(CASE WHEN s.published = true THEN 1 END) as published_count`
- **Time analysis**: Add `AVG(EXTRACT(EPOCH FROM (s."submissionAt" - s."createdAt")))` for average processing time
- **Multiple assignments**: Change `WHERE a.id = 23` to `WHERE a.id IN (SELECT id FROM assignment WHERE "createdAt" >= NOW() - INTERVAL '30 days')`

## 4. Submission Counts by Student

**Purpose**: Count how many submissions each student has made for a specific assignment.

```sql
SELECT
    a."assignmentName" as assignment_name,
    u."firstName" as student_first_name,
    u."lastName" as student_last_name,
    u."fullUserName" as student_full_name,
    COUNT(s.id) as submission_count
FROM submission s
JOIN assignment a ON s."assignmentId" = a.id
JOIN "user" u ON s."studentId" = u.id
WHERE a.id = 23
  AND s."deletedAt" IS NULL
GROUP BY a."assignmentName", u.id, u."firstName", u."lastName", u."fullUserName"
ORDER BY submission_count DESC, u."lastName", u."firstName";
```

**How to expand this query:**

- **Include student ID**: Add `u.id as student_id` to the SELECT for unique identification
- **Filter by submission type**: Add `AND st."submissionTypeName" = 'Draft'` to count only drafts
- **Date filtering**: Add `AND s."createdAt" >= NOW() - INTERVAL '30 days'` for recent submissions
- **Minimum submission count**: Add `HAVING COUNT(s.id) >= 2` to see students with multiple submissions
- **Include submission dates**: Add `MIN(s."createdAt") as first_submission, MAX(s."createdAt") as last_submission`
- **Grade analysis**: JOIN with feedback tables to include average grades
- **Organization context**: Add organization information through class relationships

## 5. Submission Counts with Student ID

**Purpose**: Same as above but includes student ID for better data integrity and unique identification.

```sql
SELECT
    a."assignmentName" as assignment_name,
    u.id as student_id,
    u."firstName" as student_first_name,
    u."lastName" as student_last_name,
    COUNT(s.id) as submission_count
FROM submission s
JOIN assignment a ON s."assignmentId" = a.id
JOIN "user" u ON s."studentId" = u.id
WHERE a.id = 23
  AND s."deletedAt" IS NULL
GROUP BY a."assignmentName", u.id, u."firstName", u."lastName"
ORDER BY submission_count DESC, u."lastName", u."firstName";
```

**How to expand this query:**

- **Performance metrics**: Add `AVG(s."processingAttempts") as avg_processing_attempts`
- **Status breakdown**: Add `COUNT(CASE WHEN s.published = true THEN 1 END) as published_count`
- **Time analysis**: Add `MIN(s."createdAt") as first_submission, MAX(s."createdAt") as last_submission`
- **Feedback completion**: Add `COUNT(CASE WHEN s."feedbackComplete" = true THEN 1 END) as completed_feedback`
- **Student type filtering**: Add `AND u."userTypeId" = 1` to filter by student type
- **Grade analysis**: JOIN with feedback tables to include average grades per student

## 6. Knowledge Point Feedback Analysis

**Purpose**: Find assignments with knowledge point feedback for recent submissions, providing comprehensive feedback analysis.

```sql
-- Find assignments with knowledge point feedback for submissions created in the past week
SELECT
    -- Assignment basic info
    a.id as assignment_id,
    a."assignmentName" as assignment_name,
    a."assignmentInstructions" as assignment_instructions,
    a."assignmentDescription" as assignment_description,
    a."dueDate" as assignment_due_date,
    a."createdAt" as assignment_created_at,

    -- Submission info
    s.id as submission_id,
    s."submissionAt" as submission_date,
    s."createdAt" as submission_created_at,
    u."firstName" as student_first_name,
    u."lastName" as student_last_name,
    u."fullUserName" as student_full_name,

    -- Feedback knowledge point info
    fkp.id as feedback_knowledge_point_id,
    fkp.feedback as feedback_text,
    fkp.grade as feedback_grade,
    fkp."paragraphNumber" as paragraph_number,
    fkp."sequenceOfText" as sequence_of_text,

    -- Knowledge point info
    kp.id as knowledge_point_id,
    kp.code as knowledge_point_code,
    kp."knowledgePointName" as knowledge_point_name,
    kp."createdAt" as knowledge_point_created_at,
    kpc."knowledgePointClassificationName" as knowledge_point_classification,

    -- Feedback type info
    ft."feedbackType" as feedback_type_name,

    -- Organization info (through ClassTopic)
    org."organizationName" as organization_name

FROM feedback_knowledge_point fkp
JOIN assignment a ON fkp."assignmentId" = a.id
JOIN submission s ON fkp."submissionId" = s.id
JOIN "user" u ON s."studentId" = u.id
JOIN knowledge_point kp ON fkp."knowledgePointId" = kp.id
LEFT JOIN knowledge_point_classification kpc ON kp."knowledgePointClassificationId" = kpc.id
LEFT JOIN feedback_type ft ON fkp."feedbackTypeId" = ft.id
LEFT JOIN class_topic ct ON a."classTopicId" = ct.id
LEFT JOIN organization org ON ct."organizationId" = org.id
WHERE s."createdAt" >= NOW() - INTERVAL '7 days'  -- Submissions created in the past week
  AND s."deletedAt" IS NULL  -- Exclude soft-deleted submissions
  AND a."deletedAt" IS NULL  -- Exclude soft-deleted assignments
  AND kp."deletedAt" IS NULL  -- Exclude soft-deleted knowledge points
ORDER BY
    s."createdAt" DESC,
    a."assignmentName",
    u."lastName",
    u."firstName",
    fkp."paragraphNumber";
```

**How to expand this query:**

- **Time period changes**: Modify `INTERVAL '7 days'` to `'30 days'`, `'90 days'`, or `'1 year'` for different periods
- **Grade filtering**: Add `AND fkp.grade >= 7` to see only high-quality feedback
- **Specific assignments**: Change `s."createdAt" >= NOW() - INTERVAL '7 days'` to `a.id IN (23, 24, 25)`
- **Student filtering**: Add `AND u."firstName" = 'John'` to filter by specific students
- **Knowledge point classification**: Add `AND kpc."knowledgePointClassificationName" = 'Grammar'` to filter by type
- **Organization filtering**: Add `AND org.id = 5` to filter by specific organization
- **Feedback quality analysis**: Add `AVG(fkp.grade) as avg_grade, COUNT(*) as feedback_count` with GROUP BY
- **Date formatting**: Use `TO_CHAR(s."createdAt", 'MM/DD/YY HH12:MI AM')` for formatted dates
- **Performance metrics**: Add submission processing time and attempt counts

## 7. Student Performance Analytics

**Purpose**: Analyze student performance over time with grade trends and submission patterns.

```sql
-- Student performance over time with grade trends
SELECT
    u.id as student_id,
    u."firstName" as student_first_name,
    u."lastName" as student_last_name,
    a."assignmentName" as assignment_name,
    AVG(fkp.grade) as average_grade,
    COUNT(fkp.id) as feedback_count,
    MIN(s."createdAt") as first_submission,
    MAX(s."createdAt") as last_submission,
    COUNT(DISTINCT s.id) as total_submissions,
    COUNT(CASE WHEN s.published = true THEN 1 END) as published_submissions,
    COUNT(CASE WHEN s."feedbackComplete" = true THEN 1 END) as completed_feedback
FROM "user" u
JOIN submission s ON u.id = s."studentId"
JOIN assignment a ON s."assignmentId" = a.id
LEFT JOIN feedback_knowledge_point fkp ON s.id = fkp."submissionId"
WHERE u."userTypeId" = 1  -- Students only
  AND s."deletedAt" IS NULL
  AND a."deletedAt" IS NULL
  AND s."createdAt" >= NOW() - INTERVAL '90 days'  -- Last 90 days
GROUP BY u.id, u."firstName", u."lastName", a.id, a."assignmentName"
ORDER BY average_grade DESC, total_submissions DESC;
```

**How to expand this query:**

- **Time period changes**: Modify `INTERVAL '90 days'` to `'30 days'`, `'6 months'`, or `'1 year'`
- **Grade filtering**: Add `HAVING AVG(fkp.grade) >= 7` to see only high-performing students
- **Assignment filtering**: Add `AND a.id IN (23, 24, 25)` for specific assignments
- **Organization filtering**: Add organization context through class relationships
- **Performance trends**: Add `LAG(AVG(fkp.grade)) OVER (PARTITION BY u.id ORDER BY a."createdAt")` for grade progression
- **Submission frequency**: Add `AVG(EXTRACT(EPOCH FROM (s."submissionAt" - s."createdAt")))` for average processing time
- **Knowledge point analysis**: JOIN with knowledge_point table to analyze specific skill areas

## 8. Assignment Completion Rates

**Purpose**: Track assignment completion rates and identify students who need additional support.

```sql
-- Assignment completion rates by student
SELECT
    a."assignmentName" as assignment_name,
    a."dueDate" as assignment_due_date,
    u."firstName" as student_first_name,
    u."lastName" as student_last_name,
    COUNT(s.id) as total_submissions,
    COUNT(CASE WHEN s.published = true THEN 1 END) as published_submissions,
    COUNT(CASE WHEN s."feedbackComplete" = true THEN 1 END) as completed_feedback,
    ROUND(
        (COUNT(CASE WHEN s.published = true THEN 1 END)::numeric /
         NULLIF(COUNT(s.id), 0)) * 100, 2
    ) as completion_percentage,
    CASE
        WHEN s."submissionAt" <= a."dueDate" THEN 'On Time'
        WHEN s."submissionAt" > a."dueDate" THEN 'Late'
        ELSE 'No Submission'
    END as submission_status
FROM assignment a
LEFT JOIN submission s ON a.id = s."assignmentId" AND s."deletedAt" IS NULL
LEFT JOIN "user" u ON s."studentId" = u.id
WHERE a."deletedAt" IS NULL
  AND a.id = 23  -- Specific assignment
GROUP BY a.id, a."assignmentName", a."dueDate", u.id, u."firstName", u."lastName", s."submissionAt"
ORDER BY completion_percentage DESC, u."lastName", u."firstName";
```

**How to expand this query:**

- **Multiple assignments**: Remove `AND a.id = 23` to see all assignments
- **Date range filtering**: Add `AND a."createdAt" >= NOW() - INTERVAL '30 days'` for recent assignments
- **Completion thresholds**: Add `HAVING completion_percentage >= 80` to see students meeting targets
- **Late submission analysis**: Add `COUNT(CASE WHEN s."submissionAt" > a."dueDate" THEN 1 END) as late_submissions`
- **Grade analysis**: JOIN with feedback tables to include average grades
- **Organization context**: Add organization information through class relationships
- **Time analysis**: Add `AVG(EXTRACT(EPOCH FROM (a."dueDate" - s."submissionAt")))` for average submission timing

## 9. Knowledge Point Usage Statistics

**Purpose**: Analyze which knowledge points are most frequently used in feedback and their effectiveness.

```sql
-- Knowledge point usage statistics and effectiveness
SELECT
    kp.id as knowledge_point_id,
    kp.code as knowledge_point_code,
    kp."knowledgePointName" as knowledge_point_name,
    kpc."knowledgePointClassificationName" as classification,
    COUNT(fkp.id) as usage_count,
    AVG(fkp.grade) as average_grade,
    MIN(fkp.grade) as min_grade,
    MAX(fkp.grade) as max_grade,
    COUNT(DISTINCT fkp."submissionId") as unique_submissions,
    COUNT(DISTINCT fkp."assignmentId") as unique_assignments,
    COUNT(DISTINCT s."studentId") as unique_students
FROM knowledge_point kp
LEFT JOIN knowledge_point_classification kpc ON kp."knowledgePointClassificationId" = kpc.id
LEFT JOIN feedback_knowledge_point fkp ON kp.id = fkp."knowledgePointId"
LEFT JOIN submission s ON fkp."submissionId" = s.id
WHERE kp."deletedAt" IS NULL
  AND s."deletedAt" IS NULL
  AND s."createdAt" >= NOW() - INTERVAL '30 days'  -- Last 30 days
GROUP BY kp.id, kp.code, kp."knowledgePointName", kpc."knowledgePointClassificationName"
ORDER BY usage_count DESC, average_grade DESC;
```

**How to expand this query:**

- **Time period changes**: Modify `INTERVAL '30 days'` to `'7 days'`, `'90 days'`, or `'1 year'`
- **Grade filtering**: Add `HAVING AVG(fkp.grade) >= 7` to see only effective knowledge points
- **Usage thresholds**: Add `HAVING COUNT(fkp.id) >= 10` to see frequently used knowledge points
- **Assignment filtering**: Add `AND fkp."assignmentId" IN (23, 24, 25)` for specific assignments
- **Student filtering**: Add `AND s."studentId" = 123` for specific students
- **Organization filtering**: Add organization context through assignment relationships
- **Trend analysis**: Add `LAG(COUNT(fkp.id)) OVER (ORDER BY kp."createdAt")` for usage trends
- **Effectiveness metrics**: Add `ROUND((COUNT(CASE WHEN fkp.grade >= 7 THEN 1 END)::numeric / COUNT(fkp.id)) * 100, 2) as effectiveness_percentage`

## 10. Feedback Quality Analysis

**Purpose**: Analyze feedback quality and patterns across assignments and students.

```sql
-- Feedback quality analysis across assignments
SELECT
    a."assignmentName" as assignment_name,
    a."dueDate" as assignment_due_date,
    COUNT(fkp.id) as total_feedback_given,
    AVG(fkp.grade) as average_feedback_grade,
    MIN(fkp.grade) as min_grade,
    MAX(fkp.grade) as max_grade,
    COUNT(DISTINCT fkp."submissionId") as unique_submissions_reviewed,
    COUNT(DISTINCT s."studentId") as unique_students_helped,
    COUNT(DISTINCT kp.id) as unique_knowledge_points_used,
    ROUND(
        (COUNT(CASE WHEN fkp.grade >= 7 THEN 1 END)::numeric /
         NULLIF(COUNT(fkp.id), 0)) * 100, 2
    ) as high_quality_feedback_percentage
FROM assignment a
JOIN feedback_knowledge_point fkp ON a.id = fkp."assignmentId"
JOIN submission s ON fkp."submissionId" = s.id
JOIN knowledge_point kp ON fkp."knowledgePointId" = kp.id
WHERE a."deletedAt" IS NULL
  AND s."deletedAt" IS NULL
  AND s."createdAt" >= NOW() - INTERVAL '30 days'  -- Last 30 days
GROUP BY a.id, a."assignmentName", a."dueDate"
ORDER BY total_feedback_given DESC, average_feedback_grade DESC;
```

**How to expand this query:**

- **Time period changes**: Modify `INTERVAL '30 days'` to `'7 days'`, `'90 days'`, or `'1 year'`
- **Grade filtering**: Add `HAVING AVG(fkp.grade) >= 7` to see only high-quality feedback assignments
- **Activity thresholds**: Add `HAVING COUNT(fkp.id) >= 20` to see assignments with significant feedback
- **Assignment filtering**: Add `AND a.id IN (23, 24, 25)` for specific assignments
- **Organization filtering**: Add organization context through class relationships
- **Knowledge point analysis**: Add `GROUP BY kp."knowledgePointName"` to analyze by knowledge point
- **Student performance**: Add `GROUP BY s."studentId"` to analyze by student
- **Feedback type analysis**: JOIN with feedback_type table to analyze feedback categories

## Query Usage Tips

### Common Modifications

1. **Change time periods**: Replace `INTERVAL '7 days'` with other periods like `'30 days'`, `'3 months'`, or `'1 year'`
2. **Filter by specific data**: Add `AND column_name = 'value'` conditions to narrow results
3. **Add aggregations**: Use `COUNT()`, `AVG()`, `MIN()`, `MAX()` with `GROUP BY` for summary statistics
4. **Format dates**: Use `TO_CHAR(date_column, 'MM/DD/YY HH12:MI AM')` for readable date formats
5. **Include additional tables**: JOIN with related tables to get more context

### Performance Considerations

- Always include `AND table."deletedAt" IS NULL` to exclude soft-deleted records
- Use appropriate indexes on filtered columns
- Consider using `LIMIT` for large result sets
- Use `EXPLAIN ANALYZE` to check query performance

### Data Relationships

- **Submissions** belong to **Assignments** and **Users**
- **Feedback Knowledge Points** link to **Submissions**, **Assignments**, and **Knowledge Points**
- **Assignments** belong to **Class Topics** which belong to **Organizations**
- **Users** belong to **Organizations** and have **User Types**
