import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { VideoAssignmentsData } from '../../types'
import { useState, useRef, useEffect } from 'react'
import { Play, Pause, RotateCcw, Check } from 'lucide-react'

interface StepPreviewProps {
  onNext: () => void
  onPrevious: () => void
}

export default function StepPreview({ onNext, onPrevious }: StepPreviewProps) {
  const { dialogData, updateDialogData } = useDialogContext<VideoAssignmentsData>()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [currentVideoUrl, setCurrentVideoUrl] = useState<string | null>(null)
  const [showFallback, setShowFallback] = useState(false)

  const videoRef = useRef<HTMLVideoElement>(null)

  // Get the recorded video from the previous step
  const recordedVideo = dialogData.recordedVideo as Blob | null

  useEffect(() => {
    if (recordedVideo && videoRef.current) {
      // Clean up previous video URL if it exists
      if (currentVideoUrl) {
        URL.revokeObjectURL(currentVideoUrl)
      }

      const videoUrl = URL.createObjectURL(recordedVideo)
      setCurrentVideoUrl(videoUrl)

      // Clear any existing source first
      videoRef.current.src = ''
      videoRef.current.load()

      // Set the new source and force reload
      videoRef.current.src = videoUrl
      videoRef.current.load()

      const video = videoRef.current

      const handleLoadedMetadata = () => {
        const videoDuration = Math.floor(video.duration)
        setDuration(videoDuration)
        // Update dialog data with actual video duration
        updateDialogData({
          videoDuration: videoDuration
        })
      }

      const handleTimeUpdate = () => {
        setCurrentTime(video.currentTime)
      }

      const handleEnded = () => {
        setIsPlaying(false)
      }

      const handleError = () => {
        console.error('Video loading error')
        setIsPlaying(false)
        setShowFallback(true)
      }

      video.addEventListener('loadedmetadata', handleLoadedMetadata)
      video.addEventListener('timeupdate', handleTimeUpdate)
      video.addEventListener('ended', handleEnded)
      video.addEventListener('error', handleError)

      return () => {
        video.removeEventListener('loadedmetadata', handleLoadedMetadata)
        video.removeEventListener('timeupdate', handleTimeUpdate)
        video.removeEventListener('ended', handleEnded)
        video.removeEventListener('error', handleError)
        URL.revokeObjectURL(videoUrl)
        setCurrentVideoUrl(null)
      }
    }

    // Return undefined if condition is not met
    return undefined
  }, [recordedVideo]) // Removed updateDialogData from dependencies

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      if (currentVideoUrl) {
        URL.revokeObjectURL(currentVideoUrl)
      }
    }
  }, [currentVideoUrl])

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const newTime = parseFloat(event.target.value)
      videoRef.current.currentTime = newTime
      setCurrentTime(newTime)
    }
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  const proceedToSubmit = () => {
    onNext()
  }

  const goBackToRecording = () => {
    // Clean up video resources before going back
    if (videoRef.current) {
      videoRef.current.src = ''
      videoRef.current.load()
    }

    // Clean up video URL
    if (currentVideoUrl) {
      URL.revokeObjectURL(currentVideoUrl)
      setCurrentVideoUrl(null)
    }

    // Clear the recorded video from dialog data
    updateDialogData({
      recordedVideo: null,
      videoDuration: 0
    })

    onPrevious()
  }

  const { assignmentName, essayWordLimitMin, essayWordLimitMax } = dialogData

  // Format duration from seconds to mm:ss
  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  // Check if video meets duration requirements
  const isDurationValid =
    duration >= (essayWordLimitMin || 5) && duration <= (essayWordLimitMax || 600)

  if (!recordedVideo) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">No video recorded yet.</p>
        <Button onClick={goBackToRecording}>Go Back to Recording</Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold mb-2">Preview Your Video</h3>
          <p className="text-sm text-gray-600 mb-4">
            Review your video recording before submitting
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Video Player */}
        <Card className="p-4">
          <h4 className="font-medium mb-4">Video Preview</h4>
          <div className="space-y-4">
            <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
              {!showFallback ? (
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  controls={false}
                  preload="metadata"
                  playsInline
                  muted
                  autoPlay={false}
                />
              ) : (
                <video
                  src={currentVideoUrl || ''}
                  className="w-full h-full object-cover"
                  controls={true}
                  preload="auto"
                  playsInline
                />
              )}

              {/* Custom Controls Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                <div className="flex items-center space-x-3">
                  <Button
                    variant="secondary"
                    onClick={togglePlayPause}
                    className="bg-white bg-opacity-20 hover:bg-opacity-30 w-12 h-12 rounded-full"
                  >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  </Button>

                  <div className="flex-1">
                    <input
                      type="range"
                      min="0"
                      max={duration || 0}
                      value={currentTime}
                      onChange={handleSeek}
                      className="w-full h-1 bg-white bg-opacity-30 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  <span className="text-white text-sm">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>
              </div>
            </div>

            {/* Duration Validation */}
            <div className={`p-3 rounded-lg ${isDurationValid ? 'bg-green-50' : 'bg-red-50'}`}>
              <div className={`text-sm ${isDurationValid ? 'text-green-800' : 'text-red-800'}`}>
                <p className="font-medium">
                  {isDurationValid
                    ? '✓ Duration Requirements Met'
                    : '⚠ Duration Requirements Not Met'}
                </p>
                <p className="mt-1">Your video: {formatTime(duration)}</p>
                <p>
                  Required: {formatDuration(essayWordLimitMin || 30)} -{' '}
                  {formatDuration(essayWordLimitMax || 600)}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Assignment Details */}
        <Card className="p-4">
          <h4 className="font-medium mb-4">Assignment Details</h4>
          <div className="space-y-4">
            <div>
              <h5 className="font-medium text-sm mb-2">Assignment:</h5>
              <p className="text-sm text-gray-700">{assignmentName}</p>
            </div>

            <div>
              <h5 className="font-medium text-sm mb-2">Duration Requirements:</h5>
              <div className="text-sm text-gray-700">
                <p>Minimum: {formatDuration(essayWordLimitMin || 5)}</p>
                <p>Maximum: {formatDuration(essayWordLimitMax || 600)}</p>
              </div>
            </div>

            <div>
              <h5 className="font-medium text-sm mb-2">Your Video:</h5>
              <div className="text-sm text-gray-700">
                <p>Duration: {formatTime(duration)}</p>
                <p>Status: {isDurationValid ? 'Ready to submit' : 'Please re-record'}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <Button onClick={goBackToRecording} variant="outlined">
          <RotateCcw className="w-4 h-4 mr-2" />
          Re-record Video
        </Button>

        <div className="flex flex-col items-end space-y-2">
          {!isDurationValid && (
            <p className="text-sm text-red-600">
              Video duration must be between {formatDuration(essayWordLimitMin || 30)} and{' '}
              {formatDuration(essayWordLimitMax || 600)}
            </p>
          )}
          <Button
            onClick={proceedToSubmit}
            disabled={!isDurationValid}
            variant={isDurationValid ? 'default' : 'outlined'}
            size="default"
          >
            <Check className="w-4 h-4 mr-2" />
            {isDurationValid ? 'Submit Video' : 'Submit Video (Disabled)'}
          </Button>
        </div>
      </div>
    </div>
  )
}
