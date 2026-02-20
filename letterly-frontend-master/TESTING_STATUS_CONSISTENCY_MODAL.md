# Testing Guide: Status Consistency Modal

## Overview

This branch implements a clickable modal dialog for status inconsistency warnings in admin interfaces. When admins see a ⚠️ warning badge next to user statuses, they can now click it to get detailed information about the data inconsistency.

## Branch Information

- **Branch**: `jr/user-filters`
- **Feature**: Status Consistency Modal for Admin Data Integrity
- **Files Modified**: StatusBadge component, admin user/student columns

---

## Test Setup Requirements

### Prerequisites

1. **Admin Access**: You need administrator access to test the admin interfaces
2. **Test Data**: Access to users/students with inconsistent status data
3. **Database Access**: Ability to create test scenarios (optional)

### Test Environment

- Frontend: `jr/user-filters` branch
- Backend: Compatible with current status data structure
- Browser: Chrome, Firefox, Safari (test responsive design)

---

## Test Scenarios

### Scenario 1: Students List - Status Inconsistency Detection

**Location**: `/admin/students` page

**Test Steps**:

1. Navigate to Admin → Students page
2. Look for students with ⚠️ warning badges next to their status
3. Verify the badge appears when:
   - Student has `active: true` but `userLinkStatus.status: 'INACTIVE'`
   - Student has `active: false` but `userLinkStatus.status: 'ACTIVE'`
   - Student has `active: true` but `userLinkStatus.status: null/undefined`

**Expected Results**:

- ⚠️ badge is visible next to inconsistent status entries
- Hover shows tooltip: "Click to learn about this data inconsistency"
- Badge has red background and is clearly clickable

---

### Scenario 2: Modal Dialog Functionality

**Test Steps**:

1. Find a student with ⚠️ warning badge
2. Click the warning badge
3. Verify modal opens correctly

**Expected Modal Content**:

- **Header**: "Status Data Inconsistency Detected" with AlertTriangle icon
- **Description**: "This student has conflicting status information..."
- **Current Issue Section** (red background):
  - Shows specific inconsistency type
  - Displays actual status values (e.g., "Account Status: Active | Enrollment Status: INACTIVE")
- **What This Means Section**:
  - 3 bullet points explaining the impact
  - Mentions login access control
- **Common Causes Section**:
  - 4 bullet points with realistic scenarios
- **Recommended Actions Section**:
  - 4 actionable steps for admins
- **"Got It" button** at bottom right

---

### Scenario 3: Different Inconsistency Types

Test each inconsistency type shows correct messaging:

#### Type 1: Active → Inactive

- **Setup**: Student with `active: true`, `userLinkStatus: 'INACTIVE'`
- **Expected**: "Active student showing as 'Inactive' in class enrollment"

#### Type 2: Inactive → Active

- **Setup**: Student with `active: false`, `userLinkStatus: 'ACTIVE'`
- **Expected**: "Inactive student showing as 'Active' in class enrollment"

#### Type 3: Active → Missing

- **Setup**: Student with `active: true`, `userLinkStatus: null`
- **Expected**: "Active student with missing enrollment status"

---

### Scenario 4: Users List - No Inconsistency Warning

**Location**: `/admin/users` page

**Test Steps**:

1. Navigate to Admin → Users page
2. Verify StatusBadge displays normally
3. Confirm NO ⚠️ badges appear (users list doesn't use userLinkStatus)

**Expected Results**:

- Status badges show "Active" or "Inactive" only
- No warning badges visible
- `userLinkStatus` is set to `undefined` for users

---

### Scenario 5: User Detail Dialogs

**Test Locations**:

- Admin Organization Users dialog
- Letterly Administrator Users dialog

**Test Steps**:

1. Click on any user to open detail dialog
2. Verify status display in dialog
3. Confirm no inconsistency warnings in dialogs

**Expected Results**:

- StatusBadge displays with `showConsistencyWarning: false`
- Clean status display without warnings

---

### Scenario 6: Modal Interaction & Accessibility

**Test Steps**:

1. Open inconsistency modal
2. Test modal behavior:
   - Click outside modal → should close
   - Press Escape key → should close
   - Click "Got It" button → should close
   - Tab navigation works properly
3. Reopen modal to test multiple interactions

**Expected Results**:

- Modal closes properly with all methods
- Focus management works correctly
- No JavaScript errors in console

---

### Scenario 7: Responsive Design

**Test Breakpoints**:

- Mobile: 375px width
- Tablet: 768px width
- Desktop: 1024px+ width

**Test Steps**:

1. Resize browser to each breakpoint
2. Open inconsistency modal at each size
3. Verify modal content remains readable

**Expected Results**:

- Modal scales appropriately
- Text remains legible
- Button positioning stays consistent
- No horizontal scrolling required

---

### Scenario 8: Performance & Loading

**Test Steps**:

1. Navigate to students page with many records
2. Verify badge rendering performance
3. Test modal opening speed
4. Check for memory leaks after multiple opens/closes

**Expected Results**:

- No noticeable lag in badge rendering
- Modal opens instantly
- No performance degradation

---

## Creating Test Data (Optional)

If you need to create inconsistent data for testing:

### SQL Examples (Use with caution in non-production):

```sql
-- Create student with active=true but userLinkStatus='INACTIVE'
UPDATE users SET active = true WHERE id = 'student-id';
UPDATE user_links SET status = 'INACTIVE' WHERE user_id = 'student-id';

-- Create student with active=false but userLinkStatus='ACTIVE'
UPDATE users SET active = false WHERE id = 'student-id';
UPDATE user_links SET status = 'ACTIVE' WHERE user_id = 'student-id';

-- Create student with active=true but no userLinkStatus
UPDATE users SET active = true WHERE id = 'student-id';
UPDATE user_links SET status = NULL WHERE user_id = 'student-id';
```

---

## Browser Compatibility Testing

Test the modal functionality across:

| Browser | Version | Status Column | Modal Dialog | Notes     |
| ------- | ------- | ------------- | ------------ | --------- |
| Chrome  | Latest  | ✓ Test        | ✓ Test       | Primary   |
| Firefox | Latest  | ✓ Test        | ✓ Test       | Secondary |
| Safari  | Latest  | ✓ Test        | ✓ Test       | macOS     |
| Edge    | Latest  | ✓ Test        | ✓ Test       | Windows   |

---

## Error Scenarios

### Test Error Handling:

1. **Network Issues**:

   - Test modal behavior if data fails to load
   - Verify graceful degradation

2. **Invalid Data**:

   - Test with null/undefined status values
   - Verify no JavaScript errors

3. **Permission Issues**:
   - Test as different user types
   - Verify appropriate access controls

---

## Success Criteria

### ✅ **Must Pass**:

- [ ] Warning badges appear for inconsistent status data
- [ ] Modal opens when clicking warning badge
- [ ] All modal content displays correctly
- [ ] Modal closes properly with all methods
- [ ] No inconsistency warnings on Users page
- [ ] Responsive design works on all screen sizes
- [ ] No JavaScript console errors

### ✅ **Performance**:

- [ ] Modal opens instantly (< 100ms)
- [ ] No memory leaks after multiple uses
- [ ] Page load time unaffected

### ✅ **Accessibility**:

- [ ] Keyboard navigation works
- [ ] Screen reader compatibility
- [ ] Focus management proper
- [ ] Color contrast meets standards

---

## Reporting Issues

When reporting bugs, please include:

1. **Environment**: Browser, screen size, user type
2. **Steps to Reproduce**: Exact sequence of actions
3. **Expected vs Actual**: What should happen vs what happened
4. **Screenshots**: Visual evidence of issues
5. **Console Logs**: Any JavaScript errors
6. **Test Data**: Student/user IDs that exhibit the problem

---

## Notes for QA

- **Focus Area**: Admin interfaces where status consistency matters
- **Data Integrity**: This feature helps admins identify real data problems
- **User Experience**: Modal should feel informative, not alarming
- **Documentation**: Modal content should be clear for non-technical admins

---

_This test guide covers the Status Consistency Modal implementation on the `jr/user-filters` branch. For questions about specific test scenarios, refer to the STATUS_CONSISTENCY_IMPLEMENTATION.md documentation._
