'use client'

import React from 'react'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingAssignmentIntroductionDialog } from '@/components/common/view-loading/view-loading-assignment-introduction-dialog'
import { LessonAssignmentVideoPlayer } from './partials/lesson-assignment-video-player'
import { LessonAssignmentContent } from './partials/lesson-assignment-content'
import { AssignmentPageLayout } from './partials/assignment-page-layout'
import { AssignmentDetails } from './partials/assignment-details'
import { AssignmentInstructions } from './partials/assignment-instructions'
import { useAssignmentPageData } from './hooks/useAssignmentPageData'
import { useMuxToken } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/hooks/useMuxToken'

interface StudentLessonAssignmentPageProps {
  assignmentId: string
}

export const StudentLessonAssignmentPage: React.FC<StudentLessonAssignmentPageProps> = ({
  assignmentId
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

  // Extract video document info (before early returns to satisfy Rules of Hooks)
  const videoDocument = documents.find((doc: any) => doc.muxVideo?.id)
  const videoPlaybackId = videoDocument?.muxVideo?.id

  // Get Mux token for video playback (must be called before any early returns)
  const { data: tokenData, isLoading: tokenLoading } = useMuxToken(videoPlaybackId)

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
      {/* Assignment Details */}
      <AssignmentDetails assignment={finalAssignment} />

      {/* Assignment Instructions */}
      <AssignmentInstructions assignment={finalAssignment} displayStyle="accordion" />

      {/* Video Player */}
      {videoDocument && (
        <LessonAssignmentVideoPlayer
          videoDocument={videoDocument}
          playbackToken={tokenData?.token || undefined}
          tokenLoading={tokenLoading}
        />
      )}

      {/* Lesson Content */}
      <LessonAssignmentContent
        assignment={finalAssignment}
        documents={documents}
        classDocuments={classDocuments}
        classTopicDocuments={classTopicDocuments}
      />
    </AssignmentPageLayout>
  )
}
