import React, { useState, useEffect, useRef } from 'react'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { VideoAssignmentsData } from '@/components/common/student-assignments-dialogs/types'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
// import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import {
  MuxVideoPlayer,
  MuxVideoPlayerRef
} from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/partials/mux-video-player'
import { useStudentVideoComments } from '../hooks/useStudentVideoComments'
import { useSubmissionVideo } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/hooks/useSubmissionVideo'
import { useMuxToken } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/hooks/useMuxToken'
// import { useOrganization } from '@/hooks/useOrganization'
import { useUserProfile } from '@/services/query/useUserProfile'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'
import { Clock, FileVideo } from 'lucide-react'
import { useSubmissionsForAssignment } from '@/services/query/useSubmissionsForAssignment'
import { VideoDraftInstructions } from './video-draft-instructions'
import { useOrganization } from '../../../../../hooks/useOrganization'
import ViewLoadingVideo from '@/components/common/view-loading/view-loading-video'
import { StepReport } from '../../partials/step-report'
import { CommentsProvider } from '@/components/common/editor/partials/comments-provider'

interface StepVideoFeedbackViewProps {
  data?: any
}

const StepVideoFeedbackViewContent: React.FC<StepVideoFeedbackViewProps> = ({ data }) => {
  const { dialogData, updateDialogData: _updateDialogData } =
    useDialogContext<VideoAssignmentsData>()
  const { assignmentStatus, id: assignmentId, class: classData, classTopic, maxRounds } = dialogData
  const { user: student } = assignmentStatus || {}
  const submission = data || assignmentStatus?.latestSubmission
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()

  // Get current user profile to get the user ID
  const { data: userProfile, isPending: userProfileLoading } = useUserProfile([
    {
      headers: parentHeaders
    }
  ])

  // Get student ID from user profile or fallback to assignmentStatus
  const studentId = userProfile?.rawData?.id || student?.id

  // Fetch all submissions for this assignment to find the correct DRAFT submission
  const { data: submissionsData, isLoading: submissionsLoading } = useSubmissionsForAssignment([
    organization,
    classData.id || 0,
    classTopic.id,
    assignmentId,
    { studentId: studentId || 0 }
  ])

  // For FEEDBACK submissions, we need to use the DRAFT submission's video
  // because FEEDBACK submissions don't have their own video files
  const isFeedbackSubmission =
    submission?.submissionType?.submissionTypeUsageType?.submissionTypeUsageName === 'FEEDBACK'

  // For feedback submissions, we need to find the corresponding DRAFT submission
  // The DRAFT submission should have the same round but different submission type
  let videoSubmissionId = submission?.id
  let commentsSubmissionId = submission?.id

  if (isFeedbackSubmission) {
    const currentRound = submission?.submissionType?.round

    // Find the DRAFT submission for the current round from all submissions
    const allSubmissions = submissionsData?.rawData || []

    // Only proceed if we have submissions data
    if (allSubmissions.length > 0) {
      const draftSubmission = allSubmissions.find(
        (sub: any) =>
          sub.submissionType?.submissionTypeUsageType?.submissionTypeUsageName === 'DRAFT' &&
          sub.submissionType?.round === currentRound
      )

      if (draftSubmission) {
        videoSubmissionId = String(draftSubmission.id)
        commentsSubmissionId = String(draftSubmission.id)
      } else {
        // If we can't find the DRAFT submission, use the latest submission as fallback
        const latestSubmission = assignmentStatus?.latestSubmission
        if (latestSubmission) {
          videoSubmissionId = String(latestSubmission.id)
          commentsSubmissionId = String(latestSubmission.id)
        }
      }
    } else {
      // If no submissions data yet, use the latest submission as fallback
      const latestSubmission = assignmentStatus?.latestSubmission
      if (latestSubmission) {
        videoSubmissionId = String(latestSubmission.id)
        commentsSubmissionId = String(latestSubmission.id)
      }
    }
  }

  // Fetch video data separately - only if we have a valid submission ID
  const shouldFetchVideo = !!(
    videoSubmissionId &&
    studentId &&
    videoSubmissionId !== '0' &&
    studentId !== 0 &&
    !submissionsLoading &&
    submissionsData?.rawData
  )

  const {
    data: videoData,
    isPending: videoLoading,
    isError: videoError,
    error: videoFetchError
  } = useSubmissionVideo({
    classId: classData.id || 0,
    classTopicId: classTopic.id,
    assignmentId,
    submissionId: shouldFetchVideo ? Number(videoSubmissionId) : 0,
    studentId: shouldFetchVideo ? Number(studentId) : 0
  })
  const [playbackToken, setPlaybackToken] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const playerRef = useRef<MuxVideoPlayerRef>(null)

  // Fetch video comments
  const shouldFetchComments = !!(
    commentsSubmissionId &&
    studentId &&
    commentsSubmissionId !== '0' &&
    studentId !== 0 &&
    !submissionsLoading &&
    submissionsData?.rawData
  )

  const {
    data: comments,
    isPending: commentsLoading,
    isError: commentsError,
    error: commentsFetchError,
    refetch: refetchComments
  } = useStudentVideoComments({
    classId: classData.id || 0,
    classTopicId: classTopic.id,
    assignmentId,
    submissionId: shouldFetchComments ? Number(commentsSubmissionId) : 0,
    studentId: shouldFetchComments ? Number(studentId) : 0
  })

  // Generate Mux token for video playback
  const {
    data: tokenData,
    isLoading: tokenLoading,
    isError: tokenError,
    error: tokenFetchError
  } = useMuxToken(videoData?.muxPlaybackId)

  // Set playback token when token data is available
  useEffect(() => {
    if (tokenData?.token) {
      setPlaybackToken(tokenData.token)
    }
  }, [tokenData?.token])

  // Handle video time updates for time-coded comments
  const handleTimeUpdate = (time: number) => {
    setCurrentTime(time)
  }

  // Handle video duration
  const handleDurationChange = (dur: number) => {
    setDuration(dur)
  }

  // Format time for display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Handle seeking to specific time
  const handleSeekToTime = (time: number) => {
    if (playerRef.current) {
      playerRef.current.seekTo(time)
      playerRef.current.play()
    }
  }

  if (userProfileLoading || submissionsLoading) {
    return (
      <div className="h-full">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel defaultSize={60} minSize={40}>
            <div className="h-full flex flex-col">
              <div className="mb-4">
                <VideoDraftInstructions
                  assignmentInstructions={dialogData.assignmentInstructions}
                  contentRef={{ current: null } as React.RefObject<HTMLDivElement>}
                  isMaximizedEditor={false}
                />
              </div>
              <Card className="p-4 mb-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Your Video Submission</h3>
                  </div>
                  <ViewLoadingVideo />
                </div>
              </Card>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle className="w-4" />
          <ResizablePanel defaultSize={40} minSize={30}>
            <div className="h-full flex flex-col">
              {submission && (
                <StepReport
                  data={submission}
                  isFeedback={true}
                  videoComments={[]}
                  videoCurrentTime={0}
                  onVideoSeekToTime={handleSeekToTime}
                  videoCommentsLoading={true}
                  videoCommentsError={false}
                  videoCommentsFetchError={undefined}
                  onRefetchVideoComments={refetchComments}
                  classId={classData.id || 0}
                  classTopicId={classTopic.id}
                  assignmentId={assignmentId}
                  submissionId={submission?.id || 0}
                  studentId={studentId || 0}
                />
              )}
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    )
  }

  // Show loading state while video is being fetched
  if (videoLoading) {
    return (
      <div className="h-full">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel defaultSize={60} minSize={40}>
            <div className="h-full flex flex-col">
              <div className="mb-4">
                <VideoDraftInstructions
                  assignmentInstructions={dialogData.assignmentInstructions}
                  contentRef={{ current: null } as React.RefObject<HTMLDivElement>}
                  isMaximizedEditor={false}
                />
              </div>
              <Card className="p-4 mb-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Your Video Submission</h3>
                  </div>
                  <ViewLoadingVideo />
                </div>
              </Card>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle className="w-4" />
          <ResizablePanel defaultSize={40} minSize={30}>
            <div className="h-full flex flex-col">
              {submission && (
                <StepReport
                  data={submission}
                  isFeedback={true}
                  videoComments={comments || []}
                  videoCurrentTime={0}
                  onVideoSeekToTime={handleSeekToTime}
                  videoCommentsLoading={commentsLoading}
                  videoCommentsError={commentsError}
                  videoCommentsFetchError={commentsFetchError}
                  onRefetchVideoComments={refetchComments}
                  classId={classData.id || 0}
                  classTopicId={classTopic.id}
                  assignmentId={assignmentId}
                  submissionId={submission?.id || 0}
                  studentId={studentId || 0}
                />
              )}
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    )
  }

  // Show error state only if there's an actual error and we're not loading
  if (videoError && !videoLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <FileVideo className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500">No video submission found</p>
          {videoFetchError && (
            <p className="text-sm text-red-500 mt-2">Error: {videoFetchError.message}</p>
          )}
        </div>
      </div>
    )
  }

  // Show error if no video data after loading is complete
  if (!videoData && !videoLoading && !videoError) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <FileVideo className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500">No video submission found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full">
      <ResizablePanelGroup direction="horizontal" className="h-full">
        {/* Video Player Panel */}
        <ResizablePanel defaultSize={60} minSize={40}>
          <div className="h-full flex flex-col">
            {/* Assignment Instructions */}
            <div className="mb-4">
              <VideoDraftInstructions
                assignmentInstructions={dialogData.assignmentInstructions}
                contentRef={{ current: null } as React.RefObject<HTMLDivElement>}
                isMaximizedEditor={false}
              />
            </div>

            {/* Video Player */}
            <Card className="p-4 mb-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Your Video Submission</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="h-4 w-4" />
                    {formatTime(duration)}
                  </div>
                </div>

                <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                  {playbackToken && videoData.muxPlaybackId ? (
                    <MuxVideoPlayer
                      ref={playerRef}
                      playbackId={videoData.muxPlaybackId}
                      playbackToken={playbackToken}
                      thumbnailToken={tokenData?.thumbnailToken}
                      onTimeUpdate={handleTimeUpdate}
                      onDurationChange={handleDurationChange}
                    />
                  ) : tokenLoading ? (
                    <ViewLoadingVideo />
                  ) : tokenError ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-white text-center p-4">
                        <div className="text-lg font-semibold mb-2 text-red-300">Token Error</div>
                        <div className="text-sm mb-1">Error: {tokenFetchError?.message}</div>
                        <div className="text-sm">
                          PlaybackId: {videoData?.muxPlaybackId || 'Not available'}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <ViewLoadingVideo />
                  )}
                </div>
              </div>
            </Card>
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle className="w-4" />

        {/* Right Panel with Feedback Report and Respond to Feedback button */}
        <ResizablePanel defaultSize={40} minSize={30}>
          <div className="h-full flex flex-col">
            {/* StepReport with Comments tab and Respond to Feedback button */}
            {submission && (
              <StepReport
                data={submission}
                isFeedback={true}
                videoComments={comments}
                videoCurrentTime={currentTime}
                onVideoSeekToTime={handleSeekToTime}
                videoCommentsLoading={commentsLoading}
                videoCommentsError={commentsError}
                videoCommentsFetchError={commentsFetchError}
                onRefetchVideoComments={refetchComments}
                classId={classData.id || 0}
                classTopicId={classTopic.id}
                assignmentId={assignmentId}
                submissionId={submission?.id || 0}
                studentId={studentId || 0}
              />
            )}
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

export const StepVideoFeedbackView: React.FC<StepVideoFeedbackViewProps> = (props) => {
  const { dialogData } = useDialogContext<VideoAssignmentsData>()

  return (
    <CommentsProvider knowledgePoints={dialogData.mergedGlobalKnowledgePoints}>
      <StepVideoFeedbackViewContent {...props} />
    </CommentsProvider>
  )
}
