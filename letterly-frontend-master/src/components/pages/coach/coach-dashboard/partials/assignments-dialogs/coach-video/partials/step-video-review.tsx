import React, { useState, useEffect, useRef } from 'react'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { VideoAssignmentsData } from '@/components/common/student-assignments-dialogs/types'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import { VideoCommentsList } from './video-comments-list'
import { VideoCommentForm } from './video-comment-form'
import { MuxVideoPlayer, MuxVideoPlayerRef } from './mux-video-player'
import { useVideoComments } from '../hooks/useVideoComments'
import { useSubmissionVideo } from '../hooks/useSubmissionVideo'
import { useMuxToken } from '../hooks/useMuxToken'
import { useOrganization } from '@/hooks/useOrganization'
import { Clock, User, Calendar, FileVideo } from 'lucide-react'
import { VideoDraftInstructions } from '@/components/common/student-assignments-dialogs/student-video/partials/video-draft-instructions'
import ViewLoadingVideo from '@/components/common/view-loading/view-loading-video'

interface StepVideoReviewProps {
  data?: any
}

export const StepVideoReview: React.FC<StepVideoReviewProps> = ({ data }) => {
  const { dialogData } = useDialogContext<VideoAssignmentsData>()
  const { assignmentStatus, id: assignmentId, class: classData, classTopic } = dialogData
  const { user: student } = assignmentStatus
  // Use the passed data prop if available, otherwise fall back to latest submission
  const submission = data || assignmentStatus.latestSubmission
  const { organization } = useOrganization()
  const contentRef = useRef<HTMLDivElement>(null)

  // Fetch video data separately
  const {
    data: videoData,
    isPending: videoLoading,
    isError: videoError,
    error: videoFetchError
  } = useSubmissionVideo({
    classId: classData.id || 0,
    classTopicId: classTopic.id,
    assignmentId,
    submissionId: submission?.id || 0,
    studentId: student.id
  })
  const [playbackToken, setPlaybackToken] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const playerRef = useRef<MuxVideoPlayerRef>(null)

  // Fetch video comments
  const {
    data: comments,
    isPending: commentsLoading,
    isError: commentsError,
    error: commentsFetchError,
    refetch: refetchComments
  } = useVideoComments({
    classId: classData.id || 0,
    classTopicId: classTopic.id,
    assignmentId,
    submissionId: submission?.id || 0,
    studentId: student.id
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

  // Listen for seek events from comments section
  useEffect(() => {
    const handleSeekEvent = (event: CustomEvent) => {
      const shouldPlay = event.detail.shouldPlay !== false // Default to true if not specified
      handleSeekToTime(event.detail.time, shouldPlay)
    }

    window.addEventListener('seekVideoPlayer', handleSeekEvent as EventListener)

    return () => {
      window.removeEventListener('seekVideoPlayer', handleSeekEvent as EventListener)
    }
  }, [])

  // Handle video time updates for time-coded comments
  const handleTimeUpdate = (time: number) => {
    setCurrentTime(time)
    // Emit custom event for comments section
    const timeUpdateEvent = new CustomEvent('videoTimeUpdate', {
      detail: { time }
    })
    window.dispatchEvent(timeUpdateEvent)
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
  const handleSeekToTime = (time: number, shouldPlay: boolean = true) => {
    if (playerRef.current) {
      playerRef.current.seekTo(time)
      if (shouldPlay) {
        playerRef.current.play()
      }
    }
  }

  if (videoLoading) {
    return <ViewLoadingVideo />
  }

  if (videoError || !videoData) {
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

  return (
    <div className="h-full flex flex-col">
      {/* Assignment Instructions */}
      <div className="mb-4">
        <VideoDraftInstructions
          assignmentInstructions={dialogData.assignmentInstructions}
          contentRef={contentRef}
          isMaximizedEditor={false}
        />
      </div>

      {/* Video Player */}
      <Card className="p-4 mb-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Video Submission</h3>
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

          {/* Video Metadata */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Student:</span>
              <div className="flex items-center gap-2 mt-1">
                <User className="h-4 w-4" />
                {student.firstName} {student.lastName}
              </div>
            </div>
            <div>
              <span className="font-medium">Submitted:</span>
              <div className="flex items-center gap-2 mt-1">
                <Calendar className="h-4 w-4" />
                {new Date(submission.submissionAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
