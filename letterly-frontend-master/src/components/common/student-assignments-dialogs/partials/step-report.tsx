import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DialogClose } from '@/components/ui/dialog'
import Tabs from '@/components/common/tabs/tabs'
import { SubmissionDto } from '@/services/LetterlyApi'
import { FormErrorMessages } from '../../form/components/error-message'
import { useDialogContext } from '../../form/dialog-form/dialog-provider'
import Tags from '@/components/common/form/dialog-form/partials/tags'
import { STEP_REPORT_TABS, STEP_REPORT_TAB_IDS } from '../student-essay/consts'
import { BtnSaveWork } from './btn-save-work'
import { KnowledgePointsTab } from './knowledge-points-tab'
import { LockKeyhole, MessageSquare } from 'lucide-react'
import { FlagsTab } from './flags-tab'
import { SubmitConfirmationPrompt } from '@/components/common/form/dialog-form/partials/submit-confirmation-prompt'
import { CancelConfirmationPrompt } from '@/components/common/form/dialog-form/partials/cancel-confirmation-prompt'
import { useSubmitCreateNewSubmission } from '../hooks/useSubmitCreateNewSubmission'
import { GradesTab } from './grades-tab'
import { AssignmentsData } from '../types'
import { BtnSubmit } from './btn-submit'
import { DownloadDocxButton } from '../../editor/partials/generate-raport-button'
import { CommentsItems } from '../../editor/partials/comments-items'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useScope } from '@/hooks/useScope'
import { VideoCommentThread } from '../student-video/partials/video-comment-thread'
import { Separator } from '@/components/ui/separator'

// Debug context fallback - student dialogs don't show debug info
function useDebugContextSafe() {
  // Student dialogs are not part of admin modal, so debug is always hidden
  return { isDebugVisible: false }
}

interface StepReportProps {
  data: SubmissionDto
  isFeedback?: boolean
  // Video-specific props
  videoComments?: any[]
  videoCurrentTime?: number
  onVideoSeekToTime?: (time: number) => void
  videoCommentsLoading?: boolean
  videoCommentsError?: boolean
  videoCommentsFetchError?: any
  onRefetchVideoComments?: () => void
  classId?: number
  classTopicId?: number
  assignmentId?: number
  submissionId?: number
  studentId?: number
}

export const StepReport: React.FC<StepReportProps> = ({
  data,
  isFeedback = false,
  videoComments,
  videoCurrentTime = 0,
  onVideoSeekToTime,
  videoCommentsLoading = false,
  videoCommentsError = false,
  videoCommentsFetchError,
  onRefetchVideoComments,
  classId,
  classTopicId,
  assignmentId,
  submissionId,
  studentId
}) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { isAdminScope, isCoachScope, isLetterlyAdministratorScope, isSuperAdministratorScope } =
    useScope()
  const isAnyAdmin = isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope
  const isEvaluatorMode =
    isAdminScope || isCoachScope || isLetterlyAdministratorScope || isSuperAdministratorScope
  const { isDebugVisible } = useDebugContextSafe()
  const [showSubmitConfirmation, setShowSubmitConfirmation] = useState<boolean>(false)
  const [showCancelConfirmation, setShowCancelConfirmation] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const {
    id,
    classTopic,
    knowledgePointsGroups,
    class: classData,
    assignmentStatus,
    maxRounds,
    isParentScope
  } = dialogData
  const {
    submissionType,
    closed,
    feedbackKnowledgePoints,
    plagiarized,
    readyToBePublished,
    feedbackComplete,
    autosaveContent
  } = data
  // @ts-expect-error -- api error
  const roundSubmission = assignmentStatus?.latestSubmission?.submissionType?.round

  // @ts-expect-error API error
  const { submissionTypeUsageType, round: currentRound } = submissionType
  const { submissionTypeUsageName } = submissionTypeUsageType
  const newDraft = useSubmitCreateNewSubmission(id, classTopic?.id || 0, Number(classData?.id || 0))
  const isCurrentRound = roundSubmission === currentRound
  const isUnderMaxRounds = roundSubmission < maxRounds

  const shouldCreateNewDraft = plagiarized
    ? false
    : readyToBePublished
      ? false
      : isCurrentRound && isUnderMaxRounds
        ? true
        : false

  // Check if this is a video assignment (has video comments props)
  const isVideoAssignment = !!videoComments

  // Show feedback tab for all assignment types when not in draft mode
  // Show comments tab only for video assignments
  const filteredTabs = STEP_REPORT_TABS.filter((tab) => {
    if (tab.id === STEP_REPORT_TAB_IDS.COMMENTS) {
      // Show comments tab only for video assignments
      return isVideoAssignment
    }
    if (tab.id === STEP_REPORT_TAB_IDS.FEEDBACK) {
      // Show feedback tab for completed submissions (not drafts)
      return submissionTypeUsageName !== 'DRAFT'
    }
    return true
  })

  const tabsData = filteredTabs.map((tab) => {
    const isDisabled = tab.id === 'flags' ? false : plagiarized

    let content: React.ReactNode
    switch (tab.id) {
      case STEP_REPORT_TAB_IDS.COMMENTS:
        content = (
          <ScrollArea className="h-full pr-2">
            <div className="flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Coach Feedback
                </h4>
                <div className="text-sm text-gray-500">{videoComments?.length || 0} comments</div>
              </div>

              <Separator className="mb-4" />

              {/* Comments List */}
              <div className="flex-1 overflow-y-auto mb-4">
                {videoCommentsLoading ? (
                  <div className="text-center py-8">
                    <div className="text-gray-700">Loading feedback...</div>
                  </div>
                ) : videoCommentsError ? (
                  <div className="text-center py-8">
                    <div className="text-red-500">
                      Error loading feedback: {videoCommentsFetchError?.message}
                    </div>
                    {onRefetchVideoComments && (
                      <Button
                        variant="outlined"
                        onClick={() => onRefetchVideoComments()}
                        className="mt-2"
                      >
                        Retry
                      </Button>
                    )}
                  </div>
                ) : videoComments && videoComments.length > 0 ? (
                  <VideoCommentThread
                    comments={videoComments}
                    currentTime={videoCurrentTime}
                    onSeekToTime={onVideoSeekToTime || (() => {})}
                    classId={classId || 0}
                    classTopicId={classTopicId || 0}
                    assignmentId={assignmentId || 0}
                    submissionId={submissionId || 0}
                    studentId={studentId || 0}
                  />
                ) : (
                  <div className="text-center py-8">
                    <div className="text-gray-700 font-medium">No feedback yet</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Your coach will provide feedback soon
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollArea>
        )
        break
      case STEP_REPORT_TAB_IDS.FEEDBACK:
        content = isVideoAssignment ? (
          <ScrollArea className="h-full pr-2">
            <div className="mt-6">
              {!isEvaluatorMode && (
                <p className="text-sm py-3">Review the feedback on your submission.</p>
              )}
              <div className="bg-gray-50 rounded-lg p-4">
                {data?.feedbackText || data?.overallAssessment ? (
                  <div className="prose prose-sm max-w-none">
                    <div className="whitespace-pre-wrap text-gray-800">
                      {data?.feedbackText || data?.overallAssessment}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-gray-700 font-medium">No overall assessment yet</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Your coach will provide detailed feedback here
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollArea>
        ) : (
          <ScrollArea className="h-full pr-2">
            <div className="mt-6">
              {!isEvaluatorMode && (
                <p className="text-sm py-3">Review the feedback and comments on your submission.</p>
              )}
              <DownloadDocxButton content={autosaveContent} />
              <div className="space-y-4">
                <CommentsItems />
              </div>
            </div>
          </ScrollArea>
        )
        break
      case STEP_REPORT_TAB_IDS.KNOWLEDGE_POINTS:
        content = (
          <ScrollArea className="h-full pr-2">
            {!isEvaluatorMode && (
              <p className="text-sm py-3 text-gray-500">
                Please find some skills that you excelled in and some skills you need to work on.
              </p>
            )}

            {/* 🔍 DEBUG: Knowledge Points Data Flow */}
            {isDebugVisible && (
              <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-xs">
                <div className="font-semibold text-yellow-800 mb-2">
                  🔍 DEBUG: Knowledge Points Data
                </div>
                <div className="space-y-1 text-yellow-700">
                  <div>
                    <strong>feedbackKnowledgePoints:</strong>{' '}
                    {feedbackKnowledgePoints
                      ? `Array(${feedbackKnowledgePoints.length})`
                      : 'undefined/null'}
                  </div>
                  <div>
                    <strong>Sample data:</strong>{' '}
                    {feedbackKnowledgePoints?.[0]
                      ? JSON.stringify({
                          id: feedbackKnowledgePoints[0].id,
                          knowledgePointName:
                            feedbackKnowledgePoints[0].knowledgePoint?.knowledgePointName,
                          grade: feedbackKnowledgePoints[0].grade,
                          feedback: feedbackKnowledgePoints[0].feedback?.slice(0, 50) + '...'
                        })
                      : 'No data'}
                  </div>
                  <div>
                    <strong>All knowledge point names:</strong>{' '}
                    {feedbackKnowledgePoints
                      ?.map((kp) => kp.knowledgePoint?.knowledgePointName)
                      .join(', ') || 'None'}
                  </div>
                </div>
              </div>
            )}

            <KnowledgePointsTab feedbackKnowledgePoints={feedbackKnowledgePoints} />
          </ScrollArea>
        )
        break
      case STEP_REPORT_TAB_IDS.GRADES:
        content = (
          <ScrollArea className="h-full pr-2">
            <GradesTab data={data} />
          </ScrollArea>
        )
        break
      case STEP_REPORT_TAB_IDS.FLAGS:
        content = (
          <ScrollArea className="h-full pr-2">
            <FlagsTab data={data} />
          </ScrollArea>
        )
        break
      default:
        content = null
    }

    return {
      ...tab,
      isDisabled: isDisabled,
      label: (
        <div className="flex gap-1 items-center">
          {isDisabled && <LockKeyhole className="w-4 h-4" />}
          {tab.label}
        </div>
      ),
      content
    }
  })

  const renderCancelButton = () => {
    // Don't show Cancel button for admin/coach viewers (read-only mode)
    if (isEvaluatorMode) {
      return null
    }

    if (closed || isParentScope) {
      return (
        <DialogClose asChild>
          <Button variant="outlined">Cancel</Button>
        </DialogClose>
      )
    } else {
      return (
        <Button variant="outlined" onClick={() => setShowCancelConfirmation(true)}>
          Cancel
        </Button>
      )
    }
  }

  // Check if admin is viewing an in-progress draft
  const isAdminViewingInProgressDraft =
    isAnyAdmin &&
    !closed &&
    // @ts-expect-error -- api type issue
    submissionType?.submissionTypeUsageType?.submissionTypeUsageName === 'DRAFT'

  // 🔍 Debug: key flags that control submit button & footer rendering
  useEffect(() => {
    console.group('[StepReport] Submit visibility debug')
    console.log('submissionTypeUsageName:', submissionTypeUsageName)
    console.log('isFeedback (prop):', isFeedback)
    console.log('closed:', closed)
    console.log('isParentScope:', isParentScope)
    console.log('isAnyAdmin:', isAnyAdmin)
    console.log('isEvaluatorMode:', isEvaluatorMode)
    console.log('isAdminViewingInProgressDraft:', isAdminViewingInProgressDraft)
    console.log('showSubmitConfirmation:', showSubmitConfirmation)
    console.log('showCancelConfirmation:', showCancelConfirmation)
    console.log('feedbackComplete:', feedbackComplete)
    console.log('shouldCreateNewDraft (Respond to Feedback btn):', shouldCreateNewDraft)
    console.groupEnd()
  }, [
    submissionTypeUsageName,
    isFeedback,
    closed,
    isParentScope,
    isAnyAdmin,
    isEvaluatorMode,
    isAdminViewingInProgressDraft,
    showSubmitConfirmation,
    showCancelConfirmation,
    feedbackComplete,
    shouldCreateNewDraft
  ])

  return (
    <Card className="h-full rounded-md border-l col-span-12 lg:col-span-4 flex flex-col">
      <CardHeader className="rounded-t-md px-3 py-6 flex flex-row items-center justify-between bg-secondary-950">
        <CardTitle className="text-white text-base font-black">
          {submissionTypeUsageName === 'DRAFT' ? 'Knowledge Points' : 'Feedback'}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-3 flex-1 flex flex-col">
        {submissionTypeUsageName === 'DRAFT' ? (
          <ScrollArea className="h-full pr-2">
            <p className="text-sm py-3 text-gray-500">
              Please find the knowledge points addressed by this assignment.
            </p>
            <div className="space-y-4">
              {/* @ts-expect-error API error */}
              {knowledgePointsGroups?.map((pointGroup) => (
                <Tags
                  key={pointGroup.id}
                  items={pointGroup.knowledgePoints}
                  title={pointGroup.knowledgePointClassificationName}
                />
              ))}
            </div>
          </ScrollArea>
        ) : (
          <Tabs tabs={tabsData} className="pt-3 flex-1" size="small" variant="arrows" />
        )}
      </CardContent>
      <CardFooter className="mt-auto px-3 space-x-3 flex-col">
        <div className="flex w-full gap-4">
          {isFeedback ? (
            <div className="flex gap-4 justify-between w-full">
              {/* Only show Cancel button for students, not for admin/coach viewers */}
              {!isEvaluatorMode && (
                <DialogClose asChild>
                  <Button variant="outlined">Cancel</Button>
                </DialogClose>
              )}
              {shouldCreateNewDraft && !feedbackComplete && (
                <Button
                  type="button"
                  onClick={async () => await newDraft.handleCreateDraft()}
                  disabled={newDraft.createNewDraft.isPending || isParentScope || isAdminScope}
                >
                  Respond to Feedback
                </Button>
              )}
            </div>
          ) : showSubmitConfirmation ? (
            <SubmitConfirmationPrompt
              onBack={() => setShowSubmitConfirmation(false)}
              onConfirm={async () => {
                setIsSubmitting(true)
                try {
                  // Prefer the specific draft form for this submission if present
                  const draftFormId = `video-draft-form-${data.id}`
                  const form =
                    (document.getElementById(draftFormId) as HTMLFormElement) ||
                    (document.querySelector('form') as HTMLFormElement | null)
                  if (form) {
                    // Create a custom event to track submission completion
                    const _submissionCompleteEvent = new CustomEvent('videoSubmissionComplete')
                    const _submissionErrorEvent = new CustomEvent('videoSubmissionError')

                    // Listen for completion events
                    const handleComplete = () => {
                      console.log('✅ Video submission completed')
                      setIsSubmitting(false)
                      setShowSubmitConfirmation(false)
                      document.removeEventListener('videoSubmissionComplete', handleComplete)
                      document.removeEventListener('videoSubmissionError', handleError)
                    }

                    const handleError = () => {
                      console.log('❌ Video submission failed')
                      setIsSubmitting(false)
                      document.removeEventListener('videoSubmissionComplete', handleComplete)
                      document.removeEventListener('videoSubmissionError', handleError)
                    }

                    document.addEventListener('videoSubmissionComplete', handleComplete)
                    document.addEventListener('videoSubmissionError', handleError)

                    // Create a submit button with id='submit' to ensure proper event handling
                    const submitButton = document.createElement('button')
                    submitButton.type = 'submit'
                    submitButton.id = 'submit'
                    submitButton.style.display = 'none'
                    form.appendChild(submitButton)

                    // Submit the form with the button
                    submitButton.click()

                    // Clean up the button after a short delay
                    setTimeout(() => {
                      if (submitButton.parentNode) {
                        submitButton.parentNode.removeChild(submitButton)
                      }
                    }, 100)
                  } else {
                    console.error('❌ Form not found:', draftFormId)
                    setIsSubmitting(false)
                  }
                } catch (error) {
                  console.error('Submission error:', error)
                  setIsSubmitting(false)
                }
              }}
              isSubmitting={isSubmitting}
            />
          ) : showCancelConfirmation ? (
            <CancelConfirmationPrompt
              onBack={() => setShowCancelConfirmation(false)}
              onSaveComplete={() => setShowCancelConfirmation(false)}
            />
          ) : isAdminViewingInProgressDraft ? (
            // Admin viewing in-progress draft - show only close button
            <DialogClose asChild>
              <Button variant="outlined">Close</Button>
            </DialogClose>
          ) : (
            <>
              {false && <BtnSaveWork isParentScope={isParentScope} />}
              <div className="flex-1"></div>
              {renderCancelButton()}
              {!closed && (
                <BtnSubmit
                  isParentScope={isParentScope}
                  setShowSubmitConfirmation={setShowSubmitConfirmation}
                />
              )}
            </>
          )}
        </div>
        {!closed && !isAdminViewingInProgressDraft && (
          <div className="mt-2">
            <FormErrorMessages />
          </div>
        )}
      </CardFooter>
    </Card>
  )
}
