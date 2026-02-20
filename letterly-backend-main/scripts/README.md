# Database Scripts

## Rich Content Assignment Finder

The `find-rich-content-assignments.js` script helps you find assignments with rich content (highlighting, comments, etc.) for testing the admin panel functionality.

### Prerequisites

- Ensure your `.env` file contains the database connection settings:
  ```env
  DATABASE_HOST=your_db_host
  DATABASE_PORT=5432
  DATABASE_USER=your_db_user
  DATABASE_PASSWORD=your_db_password
  DATABASE_NAME=your_db_name
  ```

### Usage

```bash
# Find 10 most recent submissions with rich content
node scripts/find-rich-content-assignments.js

# Find specific number of results
node scripts/find-rich-content-assignments.js --limit 5

# Filter by organization
node scripts/find-rich-content-assignments.js --org 123

# Filter by student
node scripts/find-rich-content-assignments.js --student 456

# Filter by submission type (DRAFT or FEEDBACK)
node scripts/find-rich-content-assignments.js --type FEEDBACK

# Show only recent submissions (last 30 days)
node scripts/find-rich-content-assignments.js --recent

# Show detailed content preview
node scripts/find-rich-content-assignments.js --detailed

# Combine filters
node scripts/find-rich-content-assignments.js --limit 5 --org 123 --type FEEDBACK --detailed
```

### Output

The script provides:
- Submission details (ID, assignment name, student info)
- Content analysis (whether it has highlights/comments)
- Test URLs for admin panel testing
- Summary statistics
- Testing recommendations

### Example Output

```
✅ Found 3 submission(s) with rich content:

1. Submission ID: 12345
   Assignment: "Essay on Climate Change" (ID: 678)
   Student: John Doe (ID: 123)
   Type: Draft Submission 📝
   Rich Content: 🎨 Has Highlights/Comments
   🔗 Test URL: /admin/assignments/678?student=123&submission=12345
```

### Testing the Admin Info Card Logic

Use the results to test:
1. **Enhanced View**: Submissions with highlights/comments should show the enhanced view
2. **Simplified View**: Submissions with plain content should show the simplified view
3. **Draft vs Feedback**: Verify correct messaging for different submission types
4. **Student vs Coach audience**: Test different user type scenarios

This helps validate the logic we discussed in the admin info card component.
