import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Maximize2, Minimize2, CheckCircle } from 'lucide-react'
import { SubmissionDto } from '@/services/LetterlyApi'
import { useSubmissionVideo } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/hooks/useSubmissionVideo'
import { useMuxToken } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/hooks/useMuxToken'
import {
  MuxVideoPlayer,
  MuxVideoPlayerRef
} from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-video/partials/mux-video-player'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { VideoAssignmentsData } from '../../types'
import { useUserProfile } from '@/services/query/useUserProfile'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'
import { useState, useEffect, useRef } from 'react'
import ViewLoadingVideo from '@/components/common/view-loading/view-loading-video'

interface VideoReadOnlySectionProps {
  data: SubmissionDto
  isMaximizedEditor: boolean
  toggleEditorSize: () => void
  editorHeight: number
}

export const VideoReadOnlySection: React.FC<VideoReadOnlySectionProps> = ({
  data,
  isMaximizedEditor,
  toggleEditorSize,
  editorHeight: _editorHeight
}) => {
  const { dialogData } = useDialogContext<VideoAssignmentsData>()
  const { assignmentStatus, id: assignmentId, class: classData, classTopic } = dialogData
  const { user: student } = assignmentStatus || {}
  const { parentHeaders } = useParentChildDetails()

  // Get current user profile to get the user ID
  const { data: userProfile } = useUserProfile([
    {
      headers: parentHeaders
    }
  ])

  // Get student ID from user profile or fallback to assignmentStatus
  const studentId = userProfile?.rawData?.id || student?.id

  // Fetch video data using the submission video hook
  const {
    data: videoData,
    isPending: videoLoading,
    isError: videoError
  } = useSubmissionVideo({
    classId: classData?.id || 0,
    classTopicId: classTopic?.id || 0,
    assignmentId,
    submissionId: parseInt(String(data?.id || '0'), 10),
    studentId: studentId || 0
  })

  // Generate Mux token for video playback
  const {
    data: tokenData,
    isLoading: tokenLoading,
    isError: tokenError
  } = useMuxToken(videoData?.muxPlaybackId)

  const [playbackToken, setPlaybackToken] = useState<string | null>(null)
  const playerRef = useRef<MuxVideoPlayerRef>(null)

  // Set playback token when token data is available
  useEffect(() => {
    if (tokenData?.token) {
      setPlaybackToken(tokenData.token)
    }
  }, [tokenData?.token])

  const submissionDate = data?.submissionAt
    ? new Date(data.submissionAt).toLocaleDateString()
    : 'Unknown'

  return (
    <div className="relative flex flex-col flex-1">
      <Button
        variant="icon"
        type="button"
        className="p-0 w-fit ml-auto"
        onClick={toggleEditorSize}
        title="Toggle editor size"
      >
        {isMaximizedEditor ? <Minimize2 /> : <Maximize2 />}
      </Button>

      <Card className="rounded-lg border bg-white shadow-sm border-primary">
        <div className="p-0 relative">
          <div className="flex flex-col space-y-1.5 p-6 px-1 py-0">
            <div className="w-full">
              <div className="rounded-lg border bg-white flex items-center gap-0.5 border-none shadow-none px-1 py-0 min-h-[32px] overflow-x-auto">
                <div className="flex items-center gap-0.5">
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">Submitted & Reviewed</span>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 ml-auto">
                  <span className="text-sm text-gray-500">Submitted: {submissionDate}</span>
                </div>
              </div>
              <div className="shrink-0 bg-gray-200 h-[1px] w-full my-0"></div>
            </div>
          </div>

          <div className="min-h-[180px] p-4 focus:outline-none break-all h-fit">
            {videoLoading ? (
              <ViewLoadingVideo />
            ) : videoError ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-red-600" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Video Not Available</h3>
                  <p className="text-gray-600 mb-4">Unable to load the submitted video.</p>
                </div>
              </div>
            ) : videoData ? (
              <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                {playbackToken && videoData.muxPlaybackId ? (
                  <MuxVideoPlayer
                    ref={playerRef}
                    playbackId={videoData.muxPlaybackId}
                    playbackToken={playbackToken}
                    thumbnailToken={tokenData?.thumbnailToken}
                  />
                ) : tokenLoading ? (
                  <ViewLoadingVideo />
                ) : tokenError ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-white text-center p-4">
                      <div className="text-lg font-semibold mb-2 text-red-300">Token Error</div>
                      <div className="text-sm mb-1">
                        PlaybackId: {videoData?.muxPlaybackId || 'Not available'}
                      </div>
                    </div>
                  </div>
                ) : (
                  <ViewLoadingVideo />
                )}
                <div className="absolute top-4 left-4">
                  <div className="bg-green-600 bg-opacity-80 text-white px-2 py-1 rounded text-xs">
                    ✓ Submitted
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                    Video Submission
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-600" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Draft Submitted & Reviewed
                  </h3>
                  <p className="text-gray-600 mb-4">
                    This video has been submitted and reviewed by your coach.
                  </p>
                  <p className="text-sm text-gray-500">
                    Check the <strong>FEEDBACK</strong> tab to see coach feedback.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center p-6 pt-0 pb-0 px-3 flex-col my-1">
            <div className="shrink-0 bg-gray-200 h-[1px] w-full my-0"></div>
            <p className="text-sm text-gray-500 w-full mt-1">
              This video has been submitted and reviewed. Check the FEEDBACK tab to see coach
              feedback.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
