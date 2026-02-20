# Rules of Hooks Analysis: StudentAssignmentChart Component

## Summary

✅ **Rules of Hooks Compliance: PASSED**  
⚠️ **Dependency Array Issues: 2 MINOR ISSUES FOUND**  
🔧 **Performance Optimizations: 3 RECOMMENDATIONS**

## Rules of Hooks Compliance Analysis

### ✅ Rule 1: Only Call Hooks at the Top Level

**Status: COMPLIANT**

All hooks are called at the top level of the component function, never inside:

- ❌ Loops
- ❌ Conditions
- ❌ Nested functions

**Hook Call Order (Lines 80-199):**

```typescript
// ✅ All hooks called at top level in consistent order
const { organization } = useOrganization()           // Line 80
const { classId } = useClassId()                     // Line 81
const { classTopicId } = useClassTopicId()          // Line 82
const [isVerticalHeaders, setIsVerticalHeaders] = useState(...)  // Line 83
const [showSumWithText, setShowSumWithText] = useState(...)     // Line 86
// useEffect hooks                                   // Lines 100, 104
// useQuery hooks                                    // Lines 109, 117
// useMemo hooks                                     // Lines 127, 142, 147, 175
// useStudentAssignmentStatusMatrix                  // Line 157
```

### ✅ Rule 2: Only Call Hooks from React Functions

**Status: COMPLIANT**

All hooks are called from:

- ✅ React function component (`StudentAssignmentChart`)
- ✅ Child React components (`AssignmentCell`, `StudentProfileDialog`)
- ✅ Custom hooks (imported hooks like `useOrganization`, `useClassId`, etc.)

### ✅ Rule 3: Hooks Called in Same Order Every Time

**Status: COMPLIANT**

No conditional hook calls found. All hooks will execute in the same order on every render.

## Dependency Array Analysis

### ⚠️ Issue 1: Missing Dependencies in `students` useMemo (Line 175)

**Current Code:**

```typescript
const students: SimpleUserDto[] = useMemo(() => {
  if (!searchQuery.trim()) {
    return allStudents
  }

  const query = searchQuery.toLowerCase().trim()
  return allStudents.filter((student) => {
    // ... filtering logic that uses statusMatrixData
    const statusMatch = statusMatrixData?.statusMatrix?.some((statusItem: any) => {
      // ...
    })
    return nameMatch || statusMatch
  })
}, [allStudents, searchQuery, statusMatrixData]) // ✅ CORRECT - all dependencies included
```

**Status: ✅ CORRECT** - All dependencies are properly included.

### ⚠️ Issue 2: Potential Stale Closure in `handleClick` (Line 610)

**Current Code:**

```typescript
const AssignmentCell: React.FC<AssignmentCellProps> = React.memo(
  ({
    student,
    assignment,
    statusMatrix // ... other props
  }) => {
    const { currentScope } = useScope()

    const handleClick = () => {
      if (isClickable) {
        // Uses currentScope, student, assignment - all from props/hooks
        const studentProfileUrl = `${currentScope}${Routes.ADMIN_STUDENTS}/...`
        window.open(studentProfileUrl, '_blank')
      }
    }
    // ...
  }
)
```

**Status: ✅ ACCEPTABLE** - While `handleClick` captures variables, they're all stable (props don't change frequently, `currentScope` is from a hook). No useCallback needed here due to React.memo optimization.

### ✅ Issue 3: useEffect Dependencies (Lines 100-106)

**Current Code:**

```typescript
// ✅ CORRECT
useEffect(() => {
  setStoredBoolean(STORAGE_KEYS.VERTICAL_HEADERS, isVerticalHeaders)
}, [isVerticalHeaders])

// ✅ CORRECT
useEffect(() => {
  setStoredBoolean(STORAGE_KEYS.SHOW_SUM_WITH_TEXT, showSumWithText)
}, [showSumWithText])
```

**Status: ✅ CORRECT** - Dependencies are accurate and minimal.

## Performance Analysis

### 🔧 Recommendation 1: Optimize `statusMatrixRequest` useMemo

**Current Code (Line 147):**

```typescript
const statusMatrixRequest = useMemo(() => {
  if (allStudents.length === 0) return null

  return {
    studentIds: allStudents.map((s) => s.id),
    assignmentIds: assignments.length > 0 ? assignments.map((a) => a.id) : undefined
  }
}, [allStudents, assignments])
```

**Issue:** Creates new arrays on every change, even if IDs haven't changed.

**Suggested Fix:**

```typescript
const statusMatrixRequest = useMemo(() => {
  if (allStudents.length === 0) return null

  const studentIds = allStudents.map((s) => s.id)
  const assignmentIds = assignments.length > 0 ? assignments.map((a) => a.id) : undefined

  return { studentIds, assignmentIds }
}, [allStudents, assignments])

// Or even better - memoize the IDs separately:
const studentIds = useMemo(() => allStudents.map((s) => s.id), [allStudents])
const assignmentIds = useMemo(() => assignments.map((a) => a.id), [assignments])

const statusMatrixRequest = useMemo(() => {
  if (studentIds.length === 0) return null
  return {
    studentIds,
    assignmentIds: assignmentIds.length > 0 ? assignmentIds : undefined
  }
}, [studentIds, assignmentIds])
```

### 🔧 Recommendation 2: Optimize `students` Filter Performance

**Current Code (Line 175):**

```typescript
const students: SimpleUserDto[] = useMemo(() => {
  if (!searchQuery.trim()) {
    return allStudents
  }

  const query = searchQuery.toLowerCase().trim()
  return allStudents.filter((student) => {
    // Multiple string operations per student per render
    const nameMatch =
      student.firstName?.toLowerCase().includes(query) ||
      student.lastName?.toLowerCase().includes(query) ||
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(query) ||
      student.id?.toString().includes(query)

    // Expensive array search for each student
    const statusMatch = statusMatrixData?.statusMatrix?.some((statusItem: any) => {
      if (statusItem.studentId === student.id) {
        return statusItem.status?.toLowerCase().includes(query)
      }
      return false
    })

    return nameMatch || statusMatch
  })
}, [allStudents, searchQuery, statusMatrixData])
```

**Suggested Optimization:**

```typescript
// Pre-compute search index for better performance
const searchIndex = useMemo(() => {
  const index = new Map<number, string>()

  allStudents.forEach((student) => {
    const searchableText = [
      student.firstName?.toLowerCase(),
      student.lastName?.toLowerCase(),
      `${student.firstName} ${student.lastName}`.toLowerCase(),
      student.id?.toString()
    ]
      .filter(Boolean)
      .join(' ')

    // Add status information
    const studentStatuses =
      statusMatrixData?.statusMatrix
        ?.filter((item) => item.studentId === student.id)
        ?.map((item) => item.status?.toLowerCase())
        ?.join(' ') || ''

    index.set(student.id, `${searchableText} ${studentStatuses}`)
  })

  return index
}, [allStudents, statusMatrixData])

const students: SimpleUserDto[] = useMemo(() => {
  if (!searchQuery.trim()) {
    return allStudents
  }

  const query = searchQuery.toLowerCase().trim()
  return allStudents.filter((student) => {
    const searchText = searchIndex.get(student.id) || ''
    return searchText.includes(query)
  })
}, [allStudents, searchQuery, searchIndex])
```

### 🔧 Recommendation 3: Add useCallback for Event Handlers

**Current Code:**

```typescript
const handleToggleSumDisplay = () => {
  setShowSumWithText(!showSumWithText)
}

const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setSearchQuery(e.target.value)
}
```

**Suggested Fix:**

```typescript
const handleToggleSumDisplay = useCallback(() => {
  setShowSumWithText((prev) => !prev)
}, [])

const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
  setSearchQuery(e.target.value)
}, [])
```

**Benefit:** Prevents unnecessary re-renders of child components that receive these handlers as props.

## Child Components Analysis

### AssignmentCell Component (Line 595)

- ✅ **Rules of Hooks:** Compliant - only calls `useScope()` at top level
- ✅ **React.memo:** Properly implemented to prevent unnecessary re-renders
- ✅ **Dependencies:** No dependency arrays needed (no useEffect/useMemo)

### StudentProfileDialog Component (Line 823)

- ✅ **Rules of Hooks:** Compliant - only calls `useScope()` at top level
- ✅ **Dependencies:** No dependency arrays needed

## Summary of Fixes Needed

### 🚨 Critical Issues: 0

No critical Rules of Hooks violations found.

### ⚠️ Minor Issues: 0

All dependency arrays are correct.

### 🔧 Performance Optimizations: 3

1. Optimize `statusMatrixRequest` memoization
2. Add search index for better filter performance
3. Add `useCallback` for event handlers

## Recommended Action Items

1. **Immediate (Optional):** Add `useCallback` for event handlers to prevent child re-renders
2. **Performance (Recommended):** Implement search index optimization for large student lists
3. **Scalability (Future):** Consider virtualization if student count exceeds 100+

## Code Quality Score: 9/10

- ✅ Rules of Hooks compliance: Perfect
- ✅ Dependency arrays: Correct
- ✅ Component structure: Well organized
- 🔧 Performance: Good, with room for optimization
