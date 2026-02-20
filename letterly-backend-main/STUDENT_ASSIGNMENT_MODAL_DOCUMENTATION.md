# Student Assignment Modal System Documentation

## Overview
The student assignment modal system provides a comprehensive interface for students to view, work on, and submit assignments within the Letterly platform. The system supports three assignment types (Essays, Worksheets, and Lessons) with sophisticated draft management, feedback viewing, and submission tracking.

## Architecture Overview

The modal system is built using a modular architecture with the following key components:

### Core Infrastructure
- **DialogFormProvider**: Central modal management system that handles state, navigation, and step-based workflows
- **Assignment Type Components**: Specialized modal implementations for each assignment type
- **Shared Components**: Reusable UI elements for common functionality

### Modal Trigger System
Located in: `src/components/pages/student/student-assignments/partials/columns.tsx`

The modal system is triggered from the student assignments table through action buttons. Each row in the assignment table has an arrow button that opens the appropriate modal based on assignment type:

```typescript
const AssignmentTypeComponents: Record<string, React.FC<AssignmentComponentProps>> = {
  ESSAY: StudentEssay,
  WORKSHEET: StudentWorksheet,  
  LESSON: StudentLesson
}
```

## Assignment Type Modals

### 1. Student Essay Modal
**Location**: `src/components/common/student-assignments-dialogs/student-essay/`

**Steps Configuration**:
- **Step 0 - Introduction** (`StepIntroduction`): Assignment overview and materials
- **Step 1 - Task** (`StepTask`): Working interface with drafts and feedback

**Key Features**:
- Multi-round draft and feedback system
- Rich text editor with comments support
- Knowledge points tracking
- Plagiarism detection
- Submission history via tabs

### 2. Student Worksheet Modal  
**Location**: `src/components/common/student-assignments-dialogs/student-worksheet/`

**Steps Configuration**: 
- Same two-step structure as essays (Introduction → Task)
- Specialized for worksheet-type assignments
- Similar draft/feedback workflow

### 3. Student Lesson Modal
**Location**: `src/components/common/student-assignments-dialogs/student-lesson/`

**Steps Configuration**:
- **Single Step - Introduction**: Lesson content and completion
- Simplified interface focused on content consumption
- Mark-as-complete functionality

## Modal Step System

### Step 0: Introduction (All Assignment Types)
**Component**: `step-introduction.tsx`

**Features**:
- Assignment instructions display using RichTextDisplay
- Reading materials section with documents
- Class and lesson materials integration
- Assignment status detection
- "Begin" or "New Draft" button logic

**Key Logic**:
```typescript
const shouldCreateNewSubmission = // Logic to determine if new draft is needed
const handleBegin = // Navigates to task step or creates new submission
```

### Step 1: Task (Essays & Worksheets Only)
**Component**: `step-task.tsx`

**Features**:
- Tab-based interface for submissions/drafts
- Dynamic tab creation based on submission history
- Draft vs Feedback view switching
- Submission status tracking
- Admin vs Student view differences

**Tab System**:
- Each submission becomes a tab
- Draft tabs show editor interface
- Feedback tabs show read-only view with comments
- Icons indicate completion status

## Submission Management System

### Draft View (`StepDraftView`)
**Location**: `partials/step-draft-view.tsx`

**Layout**:
- **Mobile**: Vertical stack layout
- **Desktop**: Resizable horizontal panels
  - Left panel: Instructions + Editor
  - Right panel: Knowledge Points/Report

**Features**:
- Rich text editor with commenting system
- Auto-save functionality
- Submit and save draft buttons
- Progress tracking
- Parent/admin view restrictions

### Feedback View (`StepFeedbackView`) 
**Location**: `partials/step-feedback-view.tsx`

**Layout**:
- Similar panel structure to draft view
- Read-only editor showing submitted content
- Feedback comments integration
- Plagiarism status display

**Features**:
- Immutable content display
- Inline feedback comments
- Knowledge points assessment
- Grade display
- "Respond to Feedback" option

## Report Panel System (`StepReport`)
**Location**: `partials/step-report.tsx`

The report panel is the right-side panel that shows different information based on the submission state:

### For Drafts:
- **Knowledge Points**: Shows assignment-related knowledge points
- Save Work and Submit buttons
- Progress indicators

### For Feedback:
- **Tabbed Interface** with:
  - **Feedback Tab**: Comments and feedback display
  - **Knowledge Points Tab**: Skills assessment  
  - **Grades Tab**: Grade information
  - **Flags Tab**: Issues or flags

**Key Features**:
- Download DOCX functionality
- New draft creation from feedback
- Admin view restrictions
- Plagiarism handling

## State Management

### Dialog Context System
**Location**: `src/components/common/form/dialog-form/dialog-provider.tsx`

**Key State**:
```typescript
interface AssignmentsData {
  id: number
  assignmentName: string
  assignmentInstructions: string
  assignmentStatus: AssignmentStatusDto
  maxRounds: number
  globalKnowledgePoints: KnowledgePointGroupedDto
  isParentScope: boolean
  parentHeaders: any
  // ... additional assignment data
}
```

### Form Data Management
- React Hook Form integration for draft editing
- Auto-save mechanisms
- Validation and error handling
- Submission state tracking

## User Permission System

### Role-Based Access Control:
- **Students**: Can edit drafts, view feedback, create new submissions
- **Parents**: Read-only access to student work
- **Admins**: Can view all submissions, limited editing capabilities
- **Coaches**: Full access with additional coaching features

### Permission Gates:
```typescript
const isAnyAdmin = isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope
const isParentScope = // Parent viewing child's work
const isAdminViewingInProgressDraft = // Admin viewing active student draft
```

## Submission Lifecycle

### 1. Assignment Access
- Student clicks assignment action button
- Modal opens to Introduction step
- Assignment details and materials loaded

### 2. Draft Creation
- "Begin" or "New Draft" button clicked
- New submission record created
- Task step opens with editor

### 3. Draft Work
- Student uses rich text editor
- Auto-save functionality preserves work
- Knowledge points tracked
- Comments system available

### 4. Draft Submission
- Submit button finalizes draft
- Submission moves to coach for review
- Student sees "submitted" status

### 5. Feedback Delivery
- Coach provides feedback and comments
- Grade and knowledge points assessed
- Student receives notification

### 6. Feedback Review
- Student opens modal to feedback tab
- Reviews comments and assessment
- Can create new draft if rounds available

### 7. Multi-Round System
- Process repeats for multiple rounds
- Each round creates new submission
- History preserved in tab system

## Technical Integration Points

### API Integration:
- `useAssignmentById`: Fetches assignment details
- `useSubmissionsForAssignment`: Gets submission history
- `useKnowledgePointsGlobal`: Loads knowledge point data
- Auto-save and submit mutations

### URL Parameter System:
- Assignment ID passed via URL params
- Deep linking support
- State preservation across navigation

### Error Handling:
- Network error boundaries
- Form validation errors
- Permission error handling
- Loading states for all async operations

## File Structure Summary

```
src/components/common/student-assignments-dialogs/
├── hooks/                              # Shared hooks
│   ├── useStepDetails.ts
│   ├── useStepIntroduction.ts
│   └── useSubmitCreateNewSubmission.ts
├── partials/                           # Shared components
│   ├── step-report.tsx                # Report panel system
│   ├── steps-details.tsx             # Assignment details display
│   ├── btn-save-work.tsx             # Save functionality
│   ├── btn-submit.tsx                # Submit functionality
│   ├── knowledge-points-tab.tsx      # Knowledge points display
│   ├── flags-tab.tsx                 # Flags and issues
│   └── grades-tab.tsx                # Grade display
├── student-essay/                      # Essay-specific components
│   ├── partials/
│   │   ├── step-introduction.tsx
│   │   ├── step-task.tsx
│   │   ├── step-draft-view.tsx
│   │   └── step-feedback-view.tsx
│   ├── hooks/                        # Essay-specific hooks
│   └── student-essay.tsx            # Main essay component
├── student-worksheet/                  # Worksheet-specific components
│   └── [similar structure to essay]
├── student-lesson/                     # Lesson-specific components
│   ├── partials/
│   │   └── step-introduction.tsx
│   └── student-lesson.tsx
└── types.ts                           # Shared type definitions
```

## Performance Considerations

### Optimizations:
- Lazy loading of submission data
- Efficient tab rendering with virtualization
- Auto-save debouncing
- Image and document lazy loading
- Resizable panels with preserved state

### Caching Strategy:
- Assignment data caching
- Knowledge points global cache
- Submission history caching
- User permission caching

## Security Features

### Content Security:
- XSS prevention in rich text editor
- File upload validation
- Plagiarism detection integration
- Content sanitization

### Permission Enforcement:
- Role-based component rendering
- API-level permission validation
- Draft editing restrictions
- Parent scope limitations

## Accessibility Features

### WCAG Compliance:
- Screen reader support
- Keyboard navigation
- Focus management
- Color contrast compliance
- Alt text for images

### User Experience:
- Loading states and indicators
- Error message clarity
- Mobile-responsive design
- Touch-friendly interface

This modal system represents a sophisticated assignment management interface that handles the complete student workflow from assignment access through submission and feedback review, with robust support for multiple assignment types, user roles, and submission rounds.
