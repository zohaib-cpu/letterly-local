import React, { useMemo, useState, useEffect } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Input } from '@/components/ui/input'
import { DialogClose } from '@/components/ui/dialog'
import Tabs from '@/components/common/tabs/tabs'
import { SubmissionDto } from '@/services/LetterlyApi'
import { SubmitConfirmationPrompt } from '@/components/common/form/dialog-form/partials/submit-confirmation-prompt'
import { CancelConfirmationPrompt } from '@/components/common/form/dialog-form/partials/cancel-confirmation-prompt'
import { ScrollArea } from '@/components/ui/scroll-area'
import { LockKeyhole, Clock, Edit3, Check, X } from 'lucide-react'
import { VideoFeedbackForm } from './video-feedback-form'
import { VideoCommentsList } from './video-comments-list'
import { VideoCommentForm } from './video-comment-form'
import { useVideoComments } from '../hooks/useVideoComments'
import { useOrganization } from '@/hooks/useOrganization'
import { DeleteCommentConfirmation } from './delete-comment-confirmation'
import { useDeleteVideoComment } from '../hooks/useDeleteVideoComment'
import { FormProvider } from 'react-hook-form'
import { StepSkillsCoach } from '../../partials/step-skills-coach'
import FlagSwitches from './flag-switches'
import { useFeedbackForm } from '../hooks/useFeedbackForm'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { FormErrorMessages } from '@/components/common/form/components/error-message'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { VideoAssignmentsData } from '@/components/common/student-assignments-dialogs/types'
import { KnowledgePointScoreList } from '../../partials/knowledge-point-score-list'
import { useSubmissionsForAssignment } from '@/services/query/useSubmissionsForAssignment'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'

// Video-specific tabs (similar to essay but adapted for video)
// Order matches Essay: Feedback, Knowledge Points, Grades, Flags
// Comments (video-review) is first as it's video-specific
const VIDEO_REPORT_TABS = [
  { id: 'video-review', label: 'Comments' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'knowledge-points', label: 'Knowledge Points' },
  { id: 'grades', label: 'Grades' },
  { id: 'flags', label: 'Flags' }
] as const

type VideoReportTabId = (typeof VIDEO_REPORT_TABS)[number]['id']

interface TabComponentProps {
  isClosed: boolean
  submissionType: SubmissionDto['submissionType']
  shouldAllowFeedback?: boolean
}

// Video Comments Component
const VideoCommentsSection: React.FC<{ submissionData: any; allSubmissions?: SubmissionDto[] }> = ({
  submissionData,
  allSubmissions
}) => {
  const { dialogData } = useDialogContext<VideoAssignmentsData>()
  const { assignmentStatus, id: assignmentId, class: classData, classTopic } = dialogData
  const { user: student } = assignmentStatus
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const [currentTime, setCurrentTime] = useState(0)
  const [isEditingTime, setIsEditingTime] = useState(false)
  const [customTime, setCustomTime] = useState('')
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false)
  const [commentToDelete, setCommentToDelete] = useState<{ id: number; text: string } | null>(null)

  // Get current round from submission data
  const currentRound = (submissionData?.submissionType as any)?.round || 1

  // Fetch all submissions if not provided as prop (fallback)
  const shouldFetchSubmissions = !allSubmissions || allSubmissions.length === 0
  const { data: fetchedSubmissionsData } = useSubmissionsForAssignment(
    [
      organization,
      classData.id || 0,
      classTopic.id,
      assignmentId,
      { studentId: student.id },
      { headers: parentHeaders }
    ],
    {
      enabled: shouldFetchSubmissions
    }
  )

  // Use provided submissions or fetched ones
  const effectiveSubmissions =
    allSubmissions && allSubmissions.length > 0
      ? allSubmissions
      : fetchedSubmissionsData?.rawData || []

  // Determine the correct submission ID for comments
  // If submissionData is a FEEDBACK submission, we need to find the corresponding DRAFT submission
  // because FEEDBACK submissions don't have videos (only DRAFT submissions have videos and comments)
  const getDraftSubmissionId = (): number => {
    if (!submissionData) {
      console.warn('[VideoCommentsSection] No submissionData provided')
      return 0
    }

    const submissionType = submissionData.submissionType as any
    const usageType = submissionType?.submissionTypeUsageType?.submissionTypeUsageName
    const round = submissionType?.round

    console.log('[VideoCommentsSection] Submission data:', {
      id: submissionData.id,
      usageType,
      round,
      totalSubmissions: effectiveSubmissions.length
    })

    // If it's already a DRAFT submission, use it
    if (usageType === 'DRAFT') {
      console.log(`[VideoCommentsSection] Using DRAFT submission ${submissionData.id}`)
      return submissionData.id || 0
    }

    // If it's a FEEDBACK submission, find the corresponding DRAFT submission
    if (usageType === 'FEEDBACK') {
      console.log(`[VideoCommentsSection] Looking for DRAFT submission for round ${round}`)

      const draftSubmission = effectiveSubmissions.find((sub: any) => {
        const subType = sub.submissionType as any
        const subUsageType = subType?.submissionTypeUsageType?.submissionTypeUsageName
        const subRound = subType?.round
        return subUsageType === 'DRAFT' && subRound === round
      })

      if (draftSubmission?.id) {
        console.log(
          `[VideoCommentsSection] Found DRAFT submission ${draftSubmission.id} for FEEDBACK submission ${submissionData.id} (round ${round})`
        )
        return draftSubmission.id
      } else {
        console.warn(`[VideoCommentsSection] No DRAFT submission found for round ${round}`, {
          availableSubmissions: effectiveSubmissions.map((s: any) => ({
            id: s.id,
            usageType: s.submissionType?.submissionTypeUsageType?.submissionTypeUsageName,
            round: s.submissionType?.round
          }))
        })
      }
    }

    // Fallback to submissionData.id
    console.warn(`[VideoCommentsSection] Using fallback submission ID ${submissionData.id}`)
    return submissionData.id || 0
  }

  const draftSubmissionId = getDraftSubmissionId()

  console.log(
    '[VideoCommentsSection] Final draftSubmissionId:',
    draftSubmissionId,
    'for round:',
    currentRound
  )

  // Helper functions for time formatting
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const parseTime = (timeString: string) => {
    const parts = timeString.split(':')
    if (parts.length === 2) {
      const minutes = parseInt(parts[0], 10)
      const seconds = parseInt(parts[1], 10)
      if (!isNaN(minutes) && !isNaN(seconds)) {
        return minutes * 60 + seconds
      }
    }
    return null
  }

  // Listen for video time updates from the video player
  useEffect(() => {
    const handleVideoTimeUpdate = (event: CustomEvent) => {
      setCurrentTime(event.detail.time)
    }

    const handleVideoSeek = (event: CustomEvent) => {
      setCurrentTime(event.detail.time)
    }

    // Listen for custom events from the video player
    window.addEventListener('videoTimeUpdate', handleVideoTimeUpdate as EventListener)
    window.addEventListener('videoSeek', handleVideoSeek as EventListener)

    return () => {
      window.removeEventListener('videoTimeUpdate', handleVideoTimeUpdate as EventListener)
      window.removeEventListener('videoSeek', handleVideoSeek as EventListener)
    }
  }, [])

  // Fetch video comments for the CURRENT round only (via the draftSubmissionId)
  // This ensures comments are scoped to the specific round being viewed
  const {
    data: currentRoundComments = [],
    isPending: commentsLoading,
    isError: commentsError,
    refetch: refetchComments
  } = useVideoComments({
    classId: classData.id || 0,
    classTopicId: classTopic.id,
    assignmentId,
    submissionId: draftSubmissionId,
    studentId: student.id
  })

  // Ensure we have an array
  const safeCurrentRoundComments = Array.isArray(currentRoundComments) ? currentRoundComments : []

  // Sort comments by timestamp
  const comments = [...safeCurrentRoundComments].sort((a: any, b: any) => {
    const timeA = a.timestamp ?? 0
    const timeB = b.timestamp ?? 0
    return timeA - timeB
  })

  // Determine if coach can modify comments (add/delete)
  const canModifyComments = !submissionData?.closed

  const deleteComment = useDeleteVideoComment()

  const handleSeekToTime = (time: number) => {
    setCurrentTime(time)
    // Emit custom event to seek the video player
    const seekEvent = new CustomEvent('seekVideoPlayer', {
      detail: { time }
    })
    window.dispatchEvent(seekEvent)
  }

  const handleCommentAdded = () => {
    refetchComments()
  }

  const handleDeleteComment = (comment: any) => {
    setCommentToDelete({ id: comment.id, text: comment.comment })
    setShowDeleteConfirmation(true)
  }

  const handleConfirmDelete = async () => {
    if (!commentToDelete) return

    try {
      await deleteComment.mutateAsync({
        classId: classData.id || 0,
        classTopicId: classTopic.id,
        assignmentId,
        submissionId: draftSubmissionId,
        studentId: student.id,
        commentId: commentToDelete.id
      })

      setShowDeleteConfirmation(false)
      setCommentToDelete(null)
      refetchComments()
    } catch (error) {
      console.error('Failed to delete comment:', error)
    }
  }

  const handleCancelDelete = () => {
    setShowDeleteConfirmation(false)
    setCommentToDelete(null)
  }

  const handleEditTime = () => {
    setIsEditingTime(true)
    setCustomTime(formatTime(currentTime))
  }

  const handleSaveTime = () => {
    const parsedTime = parseTime(customTime)
    if (parsedTime !== null) {
      setCurrentTime(parsedTime)
      // Emit custom event to seek the video player without auto-playing
      const seekEvent = new CustomEvent('seekVideoPlayer', {
        detail: { time: parsedTime, shouldPlay: false }
      })
      window.dispatchEvent(seekEvent)
    }
    setIsEditingTime(false)
  }

  const handleCancelEdit = () => {
    setIsEditingTime(false)
    setCustomTime('')
  }

  if (commentsLoading) {
    return <div className="p-4 text-center">Loading comments...</div>
  }

  if (commentsError) {
    return <div className="p-4 text-center text-red-600">Error loading comments</div>
  }

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex-1 min-h-0">
        <h3 className="text-lg font-semibold mb-3">Video Comments</h3>

        {/* Existing Comments - at top with fixed height and scroll */}
        <div className="flex-1 min-h-0">
          <h4 className="text-md font-medium mb-3">
            {comments.length === 0
              ? 'Comment History'
              : `Round ${currentRound} Comments (${comments.length})`}
          </h4>
          {comments.length > 0 && (
            <p className="text-xs text-gray-500 mb-2">Showing comments from round {currentRound}</p>
          )}
          <div className="h-full overflow-y-auto">
            <VideoCommentsList
              comments={comments}
              currentTime={currentTime}
              onSeekToTime={handleSeekToTime}
              classId={classData.id || 0}
              classTopicId={classTopic.id}
              assignmentId={assignmentId}
              submissionId={draftSubmissionId}
              studentId={student.id}
              onDeleteComment={handleDeleteComment}
              readOnly={!canModifyComments}
            />
          </div>
        </div>
      </div>

      {/* Current Time Display - stays at bottom */}
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Current Time:</span>
          {isEditingTime ? (
            <div className="flex items-center gap-2">
              <Input
                type="text"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
                placeholder="0:00"
                className="w-20 h-7 text-sm font-mono"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSaveTime()
                  } else if (e.key === 'Escape') {
                    handleCancelEdit()
                  }
                }}
                autoFocus
              />
              <Button
                variant="ghost"
                onClick={handleSaveTime}
                type="button"
                className="h-7 w-7 p-0"
              >
                <Check className="h-4 w-4 text-green-600" />
              </Button>
              <Button
                variant="ghost"
                onClick={handleCancelEdit}
                type="button"
                className="h-7 w-7 p-0"
              >
                <X className="h-4 w-4 text-red-600" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono text-gray-800 bg-gray-200 px-2 py-1 rounded">
                {formatTime(currentTime)}
              </span>
              <Button
                variant="ghost"
                onClick={handleEditTime}
                type="button"
                className="h-7 w-7 p-0"
                title="Edit timestamp"
              >
                <Edit3 className="h-4 w-4 text-gray-500" />
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Comment Form - stays at bottom */}
      <VideoCommentForm
        classId={classData.id || 0}
        classTopicId={classTopic.id}
        assignmentId={assignmentId}
        submissionId={draftSubmissionId}
        studentId={student.id}
        currentTime={currentTime}
        onCommentAdded={handleCommentAdded}
        onSeekToTime={handleSeekToTime}
      />

      <DeleteCommentConfirmation
        isOpen={showDeleteConfirmation}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        commentText={commentToDelete?.text}
      />
    </div>
  )
}

// Create tab components function
const createTabComponents = (
  submissionData: any,
  allSubmissions?: SubmissionDto[]
): Record<VideoReportTabId, React.FC<TabComponentProps>> => {
  return {
    'video-review': () => (
      <VideoCommentsSection submissionData={submissionData} allSubmissions={allSubmissions} />
    ),
    feedback: ({ isClosed, shouldAllowFeedback }) => (
      <>
        <p className="text-sm py-3">Please provide feedback on the video submission.</p>
        <div className="space-y-4">
          <VideoFeedbackForm readOnly={!shouldAllowFeedback} />
        </div>
      </>
    ),
    grades: ({ isClosed, shouldAllowFeedback }) => (
      <>
        <p className="text-sm py-3">Please provide grades for the video submission.</p>
        {/**
         * Align behavior with essay: grades should be editable when feedback is allowed.
         * Use shouldAllowFeedback to control read-only state instead of submission.closed.
         */}
        <StepSkillsCoach isClosed={!shouldAllowFeedback} />
      </>
    ),
    flags: ({ isClosed }) => (
      <>
        <p className="text-sm py-3">This Video could be now recommended to publication</p>
        <FlagSwitches readOnly={isClosed} />
      </>
    ),
    'knowledge-points': ({ isClosed }) => (
      <>
        <p className="text-sm py-3">
          Please find the knowledge points addressed by this assignment.
        </p>
        <KnowledgePointScoreList isClosed={isClosed} />
      </>
    )
  }
}

const TabsSkeleton = () => (
  <div className="pt-3">
    <div className="flex flex-wrap gap-2 mb-4">
      <Skeleton className="h-6 w-20 rounded-t-md" />
      <Skeleton className="h-6 w-32 rounded-t-md" />
      <Skeleton className="h-6 w-16 rounded-t-md" />
    </div>
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  </div>
)

export const StepVideoReportCoach: React.FC<{
  data: SubmissionDto
  feedbackData?: SubmissionDto
  isFeedback?: boolean
  isLatestRound?: boolean
  hasFeedbackSubmission?: boolean
  allSubmissions?: SubmissionDto[]
}> = ({
  data,
  feedbackData,
  isFeedback = false,
  isLatestRound = false,
  hasFeedbackSubmission = false,
  allSubmissions
}) => {
  const [showSubmitConfirmation, setShowSubmitConfirmation] = useState<boolean>(false)
  const [showCancelConfirmation, setShowCancelConfirmation] = useState<boolean>(false)
  const { dialogData } = useDialogContext<VideoAssignmentsData>()

  // Use feedbackData if exists (coach's submitted feedback), otherwise use draft data
  const submissionDataForForm = feedbackData || data

  const { form, submissionResponse, onSubmit } = useFeedbackForm(submissionDataForForm)
  const { isSubmitting } = form.formState
  const { closed, plagiarized, submissionType, feedbackComplete } = data
  console.log('closed', closed)
  // Treat DRAFT submissions as open for coach feedback ONLY if it's the latest round
  // AND (no feedback has been submitted yet OR feedback is not complete)
  // Previous rounds should remain read-only
  const isDraftUsage =
    // @ts-expect-error api typing
    data?.submissionType?.submissionTypeUsageType?.submissionTypeUsageName === 'DRAFT'
  const effectiveClosed =
    isDraftUsage && isLatestRound && (!hasFeedbackSubmission || !feedbackComplete)
      ? false
      : Boolean(closed)

  const tabsData = useMemo(
    () =>
      VIDEO_REPORT_TABS.map((tab) => {
        const isDisabled = tab.id === 'flags' ? false : plagiarized && effectiveClosed

        return {
          key: tab.id,
          id: tab.id,
          label: (
            <div className="flex gap-1 items-center">
              {isDisabled && <LockKeyhole className="w-4 h-4" />}
              {tab.label}
            </div>
          ),
          isDisabled,
          content: (
            <div className="h-[calc(100dvh-470px)] flex flex-col">
              {tab.id === 'video-review' ? (
                // For comments tab, don't use ScrollArea to allow sticky bottom layout
                React.createElement(
                  createTabComponents(submissionResponse, allSubmissions)[tab.id],
                  {
                    isClosed: effectiveClosed,
                    submissionType: submissionType,
                    shouldAllowFeedback: !feedbackComplete
                  }
                )
              ) : (
                // For other tabs, use ScrollArea
                <ScrollArea className="flex-1 pr-2">
                  {React.createElement(
                    createTabComponents(submissionResponse, allSubmissions)[tab.id],
                    {
                      isClosed: effectiveClosed,
                      submissionType: submissionType,
                      shouldAllowFeedback: !feedbackComplete
                    }
                  )}
                </ScrollArea>
              )}
            </div>
          )
        }
      }),
    [closed, plagiarized, submissionResponse, submissionType, feedbackComplete, allSubmissions]
  )

  const renderCancelButton = () => {
    if (effectiveClosed) {
      return (
        <DialogClose asChild>
          <Button variant="outlined" disabled={false}>
            Cancel
          </Button>
        </DialogClose>
      )
    } else {
      return (
        <Button variant="outlined" onClick={() => setShowCancelConfirmation(true)} disabled={false}>
          Cancel
        </Button>
      )
    }
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="h-full">
        <Card className="border bg-white shadow-sm h-full rounded-md border-l col-span-12 lg:col-span-4 flex flex-col">
          <CardHeader className="space-y-1.5 p-6 rounded-t-md px-3 py-6 flex flex-row items-center justify-between bg-secondary-950">
            <CardTitle className="tracking-tight text-white text-base font-black">
              Your Report
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 pt-4 px-3">
            <Tabs
              tabs={tabsData}
              size="small"
              variant="arrows"
              initialDynamicParamValue="video-review"
            />
          </CardContent>
          <CardFooter className="flex items-center p-6 pt-0 mt-auto px-3 space-x-3 flex-col">
            <div className="flex w-full gap-4">
              {isFeedback ? (
                <DialogClose asChild>
                  <Button variant="outlined" disabled={false}>
                    Cancel
                  </Button>
                </DialogClose>
              ) : showSubmitConfirmation ? (
                <SubmitConfirmationPrompt
                  onBack={() => setShowSubmitConfirmation(false)}
                  onConfirm={() => {
                    if (onSubmit && !isSubmitting) {
                      form.handleSubmit(onSubmit)()
                    }
                  }}
                  isSubmitting={isSubmitting}
                />
              ) : showCancelConfirmation ? (
                <CancelConfirmationPrompt
                  onBack={() => setShowCancelConfirmation(false)}
                  onSaveComplete={() => setShowCancelConfirmation(false)}
                />
              ) : (
                <>
                  {!effectiveClosed && (
                    <SubmitButton
                      variant="link"
                      id="update"
                      className="p-0 space-x-3 mr-auto"
                      disabled={false}
                    >
                      Save work
                    </SubmitButton>
                  )}
                  {renderCancelButton()}
                  {!effectiveClosed && (
                    <Button
                      onClick={() => setShowSubmitConfirmation(true)}
                      type="button"
                      disabled={isSubmitting}
                    >
                      Submit
                    </Button>
                  )}
                </>
              )}
            </div>
            {!effectiveClosed && (
              <div className="mt-2">
                <FormErrorMessages />
              </div>
            )}
          </CardFooter>
        </Card>
      </form>
    </FormProvider>
  )
}
