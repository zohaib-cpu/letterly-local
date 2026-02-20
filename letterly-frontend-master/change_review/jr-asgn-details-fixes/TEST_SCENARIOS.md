# Dialog Compatibility Test Scenarios

## Test Environment Setup

### Prerequisites

- Access to both student and admin accounts
- Assignment data with multiple rounds of drafts/feedback
- Browser with developer tools for URL inspection
- Network tab for monitoring API calls

### Test Data Requirements

- Student account with active assignments
- Admin/Coach account with access to student assignments
- Assignment with multiple submission rounds
- Assignment with in-progress drafts

## Test Scenarios

### 🧪 Scenario 1: Student Essay Workflow (Baseline)

**Objective:** Verify student workflow remains unchanged

**Test Steps:**

1. Login as student user
2. Navigate to assignments page
3. Click on an essay assignment
4. **Verify:** Dialog opens at step 0 (introduction)
5. Click "Begin" or "New Draft" button
6. **Verify:** Advances to step 1 (task)
7. Navigate to step 2 (report)
8. **Verify:** "Previous Step" button shows (not "Close")
9. Click "Previous Step"
10. **Verify:** Returns to step 1
11. Close dialog
12. **Verify:** URL parameters removed

**Expected Results:**

- ✅ Dialog starts at step 0
- ✅ Shows "Previous Step" button
- ✅ Normal step progression (0→1→2)
- ✅ URL: `?assignment_id=123` added/removed correctly
- ✅ No admin-specific behavior

### 🧪 Scenario 2: Admin Essay Workflow (New Behavior)

**Objective:** Verify admin workflow functions correctly

**Test Steps:**

1. Login as admin/coach user
2. Navigate to student assignments
3. Click on a student's essay assignment
4. **Verify:** Dialog opens at step 1 (task) - skips introduction
5. Navigate to step 2 (report)
6. **Verify:** "Close" button shows (not "Previous Step")
7. Click "Close" button
8. **Verify:** Dialog closes immediately
9. Reopen same assignment
10. **Verify:** Opens at step 1 again

**Expected Results:**

- ✅ Dialog starts at step 1 (skips intro)
- ✅ Shows "Close" button instead of "Previous Step"
- ✅ Admin-specific navigation behavior
- ✅ URL: `?assignment_id=123` handled correctly
- ✅ No interference with student behavior

### 🧪 Scenario 3: URL Parameter Persistence

**Objective:** Verify URL parameter handling works for both user types

**Test Steps:**

1. **Student Test:**

   - Login as student
   - Manually navigate to: `/assignments?assignment_id=123`
   - **Verify:** Dialog opens at step 0
   - Navigate through steps
   - Close dialog
   - **Verify:** URL returns to `/assignments`

2. **Admin Test:**

   - Login as admin
   - Manually navigate to: `/coach/dashboard?assignment_id=123`
   - **Verify:** Dialog opens at step 1
   - Click "Close"
   - **Verify:** URL returns to `/coach/dashboard`

3. **Suppression Test:**
   - Open dialog via URL
   - Close dialog (URL params removed)
   - **Verify:** Dialog doesn't reopen automatically
   - Add URL params again
   - **Verify:** Dialog reopens correctly

**Expected Results:**

- ✅ URL parameters work identically for both user types
- ✅ Dialog reopening works from URL
- ✅ Suppression logic prevents unwanted reopening
- ✅ URL state maintained during navigation

### 🧪 Scenario 4: Dialog State Persistence

**Objective:** Verify form data and dialog state persist correctly

**Test Steps:**

1. **Student State Test:**

   - Login as student
   - Open essay assignment
   - Navigate to step 1 (task)
   - Enter some text in editor
   - Navigate to step 2 (report)
   - Navigate back to step 1
   - **Verify:** Text is preserved
   - Close and reopen dialog
   - **Verify:** State is maintained

2. **Admin State Test:**
   - Login as admin
   - Open student assignment (starts at step 1)
   - Navigate to step 2
   - **Verify:** Student's existing content displays
   - Close and reopen
   - **Verify:** Still opens at step 1 with content

**Expected Results:**

- ✅ Form data persists across navigation
- ✅ Dialog state preserved for both user types
- ✅ Student content displays correctly for admins
- ✅ No data corruption between user types

### 🧪 Scenario 5: Mixed User Type Scenarios

**Objective:** Verify behavior with different user scopes

**Test Steps:**

1. **Parent User Test:**

   - Login as parent user
   - View child's assignments
   - Open assignment dialog
   - **Verify:** Uses student flow (starts at step 0)

2. **Coach User Test:**

   - Login as coach user
   - View student assignments
   - Open assignment dialog
   - **Verify:** Uses admin flow (starts at step 1)

3. **Letterly Administrator Test:**

   - Login as letterly admin
   - View organization assignments
   - Open assignment dialog
   - **Verify:** Uses admin flow (starts at step 1)

4. **Super Administrator Test:**
   - Login as super admin
   - View any assignment
   - Open assignment dialog
   - **Verify:** Uses admin flow (starts at step 1)

**Expected Results:**

- ✅ Parent users get student flow
- ✅ Coach users get admin flow
- ✅ Letterly admin users get admin flow
- ✅ Super admin users get admin flow
- ✅ Scope detection works correctly

### 🧪 Scenario 6: Edge Cases and Error Handling

**Objective:** Verify robust behavior in edge cases

**Test Steps:**

1. **Undefined Scope Test:**

   - Mock `useScope()` to return undefined values
   - Open assignment dialog
   - **Verify:** Defaults to student behavior (safe fallback)

2. **Missing Assignment Data Test:**

   - Open dialog with invalid assignment ID
   - **Verify:** Graceful error handling
   - **Verify:** No crashes or infinite loops

3. **Network Interruption Test:**

   - Open dialog
   - Disconnect network
   - Navigate between steps
   - **Verify:** Local state preserved
   - Reconnect network
   - **Verify:** Functionality restored

4. **Rapid Open/Close Test:**
   - Rapidly open and close dialog multiple times
   - **Verify:** No race conditions
   - **Verify:** URL parameters handled correctly
   - **Verify:** No memory leaks

**Expected Results:**

- ✅ Graceful fallback for undefined scopes
- ✅ Proper error handling for missing data
- ✅ Resilient to network issues
- ✅ No race conditions or memory leaks

### 🧪 Scenario 7: Cross-Assignment Type Testing

**Objective:** Verify behavior across different assignment types

**Test Steps:**

1. **Essay Assignment:**

   - Test both student and admin flows
   - **Verify:** Consistent behavior

2. **Worksheet Assignment:**

   - Test both student and admin flows
   - **Verify:** Consistent behavior

3. **Lesson Assignment:**
   - Test both student and admin flows
   - **Verify:** Consistent behavior

**Expected Results:**

- ✅ Consistent behavior across all assignment types
- ✅ No type-specific regressions
- ✅ Proper scope detection for all types

## Automated Test Suggestions

### Unit Tests

```typescript
describe('DialogProvider', () => {
  it('should default to step 0 when initialStep not provided', () => {
    // Test backward compatibility
  })

  it('should start at initialStep when provided', () => {
    // Test new functionality
  })

  it('should reset to initialStep on close', () => {
    // Test state management
  })
})

describe('Student Dialogs', () => {
  it('should use student flow for non-admin users', () => {
    // Mock useScope to return non-admin
    // Verify initialStep=0, showCloseInsteadOfPrevious=false
  })

  it('should use admin flow for admin users', () => {
    // Mock useScope to return admin
    // Verify initialStep=1, showCloseInsteadOfPrevious=true
  })
})
```

### Integration Tests

```typescript
describe('Dialog URL Integration', () => {
  it('should handle URL parameters correctly for students', () => {
    // Test URL param handling for student flow
  })

  it('should handle URL parameters correctly for admins', () => {
    // Test URL param handling for admin flow
  })

  it('should suppress reopening after manual close', () => {
    // Test suppression logic
  })
})
```

### E2E Tests

```typescript
describe('Dialog User Flows', () => {
  it('should complete student assignment workflow', () => {
    // Full student workflow test
  })

  it('should complete admin review workflow', () => {
    // Full admin workflow test
  })

  it('should handle user type switching', () => {
    // Test switching between user types
  })
})
```

## Success Criteria

### ✅ Backward Compatibility

- [ ] All existing student workflows function identically
- [ ] No breaking changes to existing APIs
- [ ] URL parameter handling unchanged
- [ ] Form data persistence unchanged

### ✅ New Admin Functionality

- [ ] Admin users skip introduction step
- [ ] Admin users see "Close" instead of "Previous Step"
- [ ] Admin workflow is intuitive and efficient
- [ ] No interference with student workflows

### ✅ Robustness

- [ ] Graceful handling of edge cases
- [ ] Proper error handling and fallbacks
- [ ] No memory leaks or race conditions
- [ ] Consistent behavior across assignment types

### ✅ User Experience

- [ ] Smooth transitions for both user types
- [ ] Intuitive navigation for each user type
- [ ] No confusion or unexpected behavior
- [ ] Proper visual indicators and feedback

## Risk Mitigation

### High Priority Issues

- **Student workflow regression**: Immediate rollback required
- **URL parameter corruption**: Data loss prevention critical
- **State persistence failure**: User experience severely impacted

### Medium Priority Issues

- **Admin workflow confusion**: UX improvement needed
- **Scope detection failure**: Fallback behavior acceptable
- **Performance degradation**: Optimization required

### Low Priority Issues

- **Visual inconsistencies**: Polish in next iteration
- **Edge case handling**: Document known limitations
- **Minor UX improvements**: Future enhancement backlog

## Conclusion

This comprehensive test suite ensures that the new admin dialog flow maintains complete compatibility with existing student workflows while providing the enhanced admin experience. The test scenarios cover all critical paths, edge cases, and user types to validate the implementation's robustness and reliability.
