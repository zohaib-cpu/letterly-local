# Assignment Sample Data Generator

This script generates realistic sample assignment data with various statuses to populate the coach and admin views for testing and demonstration purposes.

## Prerequisites

Before running the script, ensure you have:

1. **Database with existing data:**
   - Students (User entities with USER_TYPE.STUDENT)
   - Class topics (ClassTopic entities)
   - Assignment types, classifications, and other reference data

2. **Environment variables configured:**
   - `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_NAME`

## What the script creates

### 📝 **60 Assignments** across different types:
- **Essays:** Persuasive, analytical, research-based topics
- **Worksheets:** Grammar, vocabulary, reading comprehension

### 👥 **Multiple students per assignment** (3-8 students each)

### 📊 **Realistic status distribution:**
- **Not Started** (10%) - Fresh assignments
- **Draft 1** (15%) - Students working on first draft  
- **Feedback 1** (15%) - Coach reviewing first submission
- **Draft 2** (12%) - Students working on revisions
- **Feedback 2** (12%) - Coach reviewing second submission
- **Draft 3** (8%) - Advanced revision stage
- **Feedback 3** (8%) - Final coaching round
- **Completed** (10%) - Finished assignments
- **To Be Published** (5%) - Ready for publication
- **Published** (3%) - Published work
- **Plagiarized** (2%) - Flagged assignments

### 📄 **Complete submission history:**
- **Student drafts** with realistic essay/worksheet content
- **Coach feedback** with constructive comments
- **Proper submission timelines** and due dates
- **Publication flags** and status indicators

### 🗓️ **Varied timing:**
- Due dates spread over next 30 days
- Week numbers (1-16 for semester tracking)
- Realistic turnaround times (1-5 days)
- Proper submission and feedback dates

## How to run

### Using npm script (recommended)
```bash
cd Backend
npm run generate:assignments
```

### Direct execution
```bash
cd Backend
npx ts-node scripts/generate-sample-assignments-simple.ts
```

## Sample output

```
🚀 Starting sample assignment generation...
✅ Database connection established
Loading database entities...
Found 6 students, 1 class topics
📝 Creating 60 assignments for 6 students...
✨ Created 10/60 assignments...
✨ Created 20/60 assignments...
✨ Created 30/60 assignments...
✨ Created 40/60 assignments...
✨ Created 50/60 assignments...
✨ Created 60/60 assignments...
🎉 Sample data generation completed successfully!
✅ Created 60 assignments with various statuses and submissions
📊 Data includes:
   • Mixed assignment types (Essays & Worksheets)
   • Various completion statuses (Not Started → Published)
   • Realistic submission timelines
   • Draft and feedback submissions
   • Random publication and plagiarism flags
   • Multiple students per assignment
🔌 Database connection closed
✅ Script completed successfully
```

## What you'll see in the admin/coach views

After running the script, you'll have:

1. **Coach Dashboard:** Assignments at various stages requiring attention
2. **Admin Coach View:** Complete overview of all assignment statuses
3. **Assignment Details:** Full draft and feedback history
4. **Filtering Data:** Assignments across different:
   - Students and lessons
   - Week numbers and due dates  
   - Assignment types and statuses
   - Publication states

## Technical Implementation

The script uses:
- **Raw SQL queries** for reliable database operations
- **PostgreSQL client** for direct database connection
- **Realistic data distribution** based on actual usage patterns
- **Proper entity relationships** matching the application schema

## Troubleshooting

### "No students found in database"
- Ensure you have User entities with `userType.id = 1` (STUDENT)
- Check that students belong to organizations with class topics

### "No class topics found in database"
- Ensure you have ClassTopic entities with proper relationships
- Verify class topics are linked to classes and organizations

### Database connection errors
- Verify your `.env` file has correct database credentials
- Ensure the database server is running and accessible
- Check SSL configuration for hosted databases

## Customization

You can modify the script to:

- **Change assignment count:** Edit `assignmentsToCreate = 60`
- **Adjust status distribution:** Modify `statusWeights` array
- **Add new assignment templates:** Extend `assignmentTemplates` array
- **Change content:** Update `sampleEssayContent` and `sampleWorksheetContent`
- **Modify date ranges:** Adjust due date generation logic

## Data cleanup

To remove generated data, you can:

1. **Delete assignments by date range** (recommended)
2. **Use migration scripts** to clean specific data
3. **Restore database backup** if needed

The script creates assignments with recent timestamps, making them easy to identify and remove if needed.

## Debug Tool

A debug script is also available to inspect database contents:

```bash
npx ts-node scripts/debug-database.ts
```

This will show:
- Available user types and counts
- Organizations in the database
- Class topics and their status
- Assignment types and classifications
- Current assignment count 