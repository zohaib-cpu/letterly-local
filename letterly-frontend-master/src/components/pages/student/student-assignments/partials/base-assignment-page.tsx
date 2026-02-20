'use client'

import React from 'react'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingAssignmentIntroductionDialog } from '@/components/common/view-loading/view-loading-assignment-introduction-dialog'
import { AssignmentPageLayout } from './assignment-page-layout'
import { useAssignmentPageData } from '../hooks/useAssignmentPageData'
import { AssignmentDto } from '@/services/LetterlyApi'
import { OtherAssignmentContent } from './other-assignment-content'

interface BaseAssignmentPageProps {
  assignmentId: string
  /**
   * Optional render function for custom content (e.g., video player for lessons)
   * Receives assignment data and documents
   */
  renderCustomContent?: (props: {
    assignment: AssignmentDto
    documents: any[]
    classDocuments: any[]
    classTopicDocuments: any[]
  }) => React.ReactNode
  /**
   * Modal component to use for the assignment
   */
  ModalComponent: React.ComponentType<{
    data: AssignmentDto
    triggerButton?: React.ReactNode
    canOpen?: boolean
    initialStep?: number
  }>
  /**
   * Optional custom content component (e.g., LessonAssignmentContent for lessons)
   * If provided, replaces the default OtherAssignmentContent
   */
  CustomContentComponent?: React.ComponentType<{
    assignment: AssignmentDto
    documents: any[]
    classDocuments: any[]
    classTopicDocuments: any[]
  }>
}

/**
 * Base assignment page component with shared loading/error handling and layout
 * Used by all assignment type pages (Essay, Lesson, Worksheet, Recording)
 */
export const BaseAssignmentPage: React.FC<BaseAssignmentPageProps> = ({
  assignmentId,
  renderCustomContent,
  ModalComponent,
  CustomContentComponent
}) => {
  const {
    assignmentPending,
    assignmentError,
    assignmentErrorData,
    assignment,
    syllabusPending,
    syllabusError,
    allAssignments,
    finalAssignment,
    documents,
    classDocuments,
    classTopicDocuments
  } = useAssignmentPageData(assignmentId)

  if (assignmentPending) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <ViewLoadingAssignmentIntroductionDialog />
      </div>
    )
  }

  if (assignmentError || !assignment) {
    return <ViewError error={assignmentErrorData || new Error('Assignment not found')} />
  }

  return (
    <AssignmentPageLayout
      assignment={finalAssignment}
      allAssignments={allAssignments}
      syllabusPending={syllabusPending}
      syllabusError={syllabusError}
    >
      <>
        {renderCustomContent &&
          renderCustomContent({
            assignment: finalAssignment,
            documents,
            classDocuments,
            classTopicDocuments
          })}
        {CustomContentComponent ? (
          <CustomContentComponent
            assignment={finalAssignment}
            documents={documents}
            classDocuments={classDocuments}
            classTopicDocuments={classTopicDocuments}
          />
        ) : (
          <OtherAssignmentContent
            assignment={finalAssignment}
            documents={documents}
            classDocuments={classDocuments}
            classTopicDocuments={classTopicDocuments}
            ModalComponent={ModalComponent}
          />
        )}
      </>
    </AssignmentPageLayout>
  )
}
