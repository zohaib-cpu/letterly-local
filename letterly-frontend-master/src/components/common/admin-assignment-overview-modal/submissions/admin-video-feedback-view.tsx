'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Card } from '@/components/ui/card'
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable'
import {
  MuxVideoPlayer,
  MuxVideoPlayerRef
} from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/partials/mux-video-player'
import { useSubmissionVideo } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/hooks/useSubmissionVideo'
import { useMuxToken } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/hooks/useMuxToken'
import { useStudentVideoComments } from '@/components/common/student-assignments-dialogs/student-video/hooks/useStudentVideoComments'
import { VideoCommentsList } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/partials/video-comments-list'
import { VideoDraftInstructions } from '@/components/common/student-assignments-dialogs/student-video/partials/video-draft-instructions'
import { Clock, User, Calendar, FileVideo, MessageSquare } from 'lucide-react'
import type { SubmissionDto } from './submission-types'
import type { FeedbackKnowledgePointDto } from '@/services/LetterlyApi'

interface AdminVideoFeedbackViewProps {
  data: SubmissionDto
  rawSubmission: any
  knowledgePoints: FeedbackKnowledgePointDto[]
  sortedSubmissions?: any[]
  assignmentData?: any
}

export const AdminVideoFeedbackView: React.FC<AdminVideoFeedbackViewProps> = ({
  data: _data,
  rawSubmission,
  knowledgePoints: _knowledgePoints,
  sortedSubmissions = [],
  assignmentData: propAssignmentData
}) => {
  const [playbackToken, setPlaybackToken] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const playerRef = useRef<MuxVideoPlayerRef>(null)

  // Extract assignment and submission data from the correct structure
  const assignmentData = propAssignmentData || rawSubmission.assignmentData || {}

  // Get IDs from the correct sources - these should come from the parent component
  // The admin assignment overview API returns class info in the course field
  const classData = assignmentData.resource?.data?.class || assignmentData.class || {}
  const classTopic = assignmentData.resource?.data?.classTopic || assignmentData.classTopic || {}
  const course = assignmentData.resource?.data?.course || assignmentData.course || {}

  // Try multiple sources for assignment ID
  const assignmentId =
    assignmentData.resource?.data?.id ||
    assignmentData.id ||
    assignmentData.assignmentId ||
    rawSubmission.assignmentId

  // Try multiple sources for student ID
  const studentId =
    assignmentData.resource?.data?.assignmentStatus?.user?.id ||
    assignmentData.assignmentStatus?.user?.id ||
    assignmentData.assignee?.id ||
    rawSubmission.studentId

  // Fallback: try to get IDs from URL parameters if they're still 0
  // This is a fallback for cases where the data structure doesn't include the IDs
  let classIdFromUrl = null
  let classTopicIdFromUrl = null

  if (typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search)
    classIdFromUrl = urlParams.get('classId')
    classTopicIdFromUrl = urlParams.get('classTopicId')
  }

  // Use course.id as classId if available (from admin assignment overview API)
  const finalClassId = classData.id || course.id || classIdFromUrl || 0
  const finalClassTopicId = classTopic.id || classTopicIdFromUrl || 0
  const finalAssignmentId = assignmentId || 0
  const finalStudentId = studentId || 0

  // For FEEDBACK submissions, we need to find the corresponding DRAFT submission
  // because FEEDBACK submissions don't have their own video files
  const isFeedbackSubmission = rawSubmission.submissionType?.toUpperCase().includes('FEEDBACK')

  let videoSubmissionId = rawSubmission.id
  let commentsSubmissionId = rawSubmission.id

  if (isFeedbackSubmission) {
    const currentRound = rawSubmission.submissionRound || 1

    // Find the DRAFT submission for the current round
    const draftSubmission = sortedSubmissions.find(
      (sub: any) =>
        sub.submissionType?.toUpperCase().includes('DRAFT') && sub.submissionRound === currentRound
    )

    if (draftSubmission) {
      videoSubmissionId = draftSubmission.id
      commentsSubmissionId = draftSubmission.id
    }
  }

  // Fetch video data
  const {
    data: videoData,
    isPending: videoLoading,
    isError: videoError,
    error: videoFetchError
  } = useSubmissionVideo({
    classId: Number(finalClassId),
    classTopicId: Number(finalClassTopicId),
    assignmentId: Number(finalAssignmentId),
    submissionId: videoSubmissionId || 0,
    studentId: Number(finalStudentId)
  })

  // Fetch video comments
  const {
    data: comments,
    isPending: commentsLoading,
    isError: commentsError,
    error: commentsFetchError,
    refetch: refetchComments
  } = useStudentVideoComments({
    classId: Number(finalClassId),
    classTopicId: Number(finalClassTopicId),
    assignmentId: Number(finalAssignmentId),
    submissionId: commentsSubmissionId || 0,
    studentId: Number(finalStudentId)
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

  // Handle comment deletion (admin can delete comments)
  const handleDeleteComment = async (comment: any) => {
    // For now, just refetch comments - in a real implementation, you'd call a delete API
    console.log('Delete comment:', comment)
    refetchComments()
  }

  // Show loading state while video is being fetched
  if (videoLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-700">Loading video...</p>
        </div>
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
                assignmentInstructions={assignmentData.assignmentInstructions}
                contentRef={{ current: null } as React.RefObject<HTMLDivElement>}
                isMaximizedEditor={false}
              />
            </div>

            {/* Video Player */}
            <Card className="p-4 mb-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Student Video Submission</h3>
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
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      {tokenLoading ? (
                        <div className="text-white text-center p-4">
                          <div className="text-lg font-semibold">Loading video...</div>
                          <div className="text-sm mt-2">Generating playback token...</div>
                        </div>
                      ) : tokenError ? (
                        <div className="text-white text-center p-4">
                          <div className="text-lg font-semibold mb-2 text-red-300">Token Error</div>
                          <div className="text-sm mb-1">Error: {tokenFetchError?.message}</div>
                          <div className="text-sm">
                            PlaybackId: {videoData?.muxPlaybackId || 'Not available'}
                          </div>
                        </div>
                      ) : (
                        <div className="text-white text-center p-4">
                          <div className="text-lg font-semibold mb-2">Unable to load video</div>
                          <div className="text-sm mb-1">
                            PlaybackId: {videoData?.muxPlaybackId || 'Not available'}
                          </div>
                          <div className="text-sm mb-1">
                            Token: {playbackToken ? 'Present' : 'Missing'}
                          </div>
                          <div className="text-sm">
                            Token Loading: {tokenLoading ? 'Yes' : 'No'}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Video Metadata */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Student:</span>
                    <div className="flex items-center gap-2 mt-1">
                      <User className="h-4 w-4" />
                      {rawSubmission.studentName || 'Unknown Student'}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Submitted:</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(rawSubmission.submissionAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </ResizablePanel>

        <ResizableHandle />

        {/* Comments Panel */}
        <ResizablePanel defaultSize={40} minSize={30}>
          <div className="h-full flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="h-5 w-5" />
              <h3 className="text-lg font-semibold">Video Comments</h3>
            </div>

            {commentsLoading ? (
              <div className="flex items-center justify-center h-32">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900 mx-auto mb-2"></div>
                  <p className="text-sm text-gray-600">Loading comments...</p>
                </div>
              </div>
            ) : commentsError ? (
              <div className="flex items-center justify-center h-32">
                <div className="text-center">
                  <p className="text-sm text-red-600">Error loading comments</p>
                  {commentsFetchError && (
                    <p className="text-xs text-red-500 mt-1">{commentsFetchError.message}</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-hidden">
                <VideoCommentsList
                  comments={comments || []}
                  currentTime={currentTime}
                  onSeekToTime={handleSeekToTime}
                  classId={Number(finalClassId)}
                  classTopicId={Number(finalClassTopicId)}
                  assignmentId={Number(finalAssignmentId)}
                  submissionId={commentsSubmissionId || 0}
                  studentId={Number(finalStudentId)}
                  onDeleteComment={handleDeleteComment}
                />
              </div>
            )}
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
