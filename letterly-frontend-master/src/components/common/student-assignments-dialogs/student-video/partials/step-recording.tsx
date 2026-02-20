import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { VideoAssignmentsData } from '../../types'
import { useState, useRef, useEffect } from 'react'
import { Camera, Square, Trash2, FlipHorizontal } from 'lucide-react'
import { VideoWatermark } from '../utils/video-watermark'
import { getSupportedVideoMimeType } from '../utils/video-format-utils'

interface StepRecordingProps {
  onNext: () => void
}

export default function StepRecording({ onNext }: StepRecordingProps) {
  const { dialogData, updateDialogData } = useDialogContext<VideoAssignmentsData>()
  const [isRecording, setIsRecording] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [recordedVideo, setRecordedVideo] = useState<Blob | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [recordingTime, setRecordingTime] = useState(0)
  const [isMirrorMode, setIsMirrorMode] = useState(true) // Default to mirror mode for better UX

  // Check if submission is closed (submitted)
  const isSubmissionClosed = dialogData.assignmentStatus?.latestSubmission?.closed || false

  // Get supported MIME type for this browser
  const supportedMimeType = getSupportedVideoMimeType()

  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null)
  const watermarkRef = useRef<VideoWatermark | null>(null)
  const canvasStreamRef = useRef<MediaStream | null>(null)

  // Initialize camera on component mount
  useEffect(() => {
    // Small delay to ensure component is fully mounted
    const timer = setTimeout(() => {
      initializeCamera()
    }, 100)

    return () => {
      clearTimeout(timer)
      // Cleanup camera stream
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
      }
      // Cleanup canvas stream
      if (canvasStreamRef.current) {
        canvasStreamRef.current.getTracks().forEach((track) => track.stop())
        canvasStreamRef.current = null
      }
      // Cleanup watermark
      if (watermarkRef.current) {
        watermarkRef.current.destroy()
        watermarkRef.current = null
      }
      // Cleanup recording timer
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current)
        recordingTimerRef.current = null
      }
      // Cleanup media recorder
      if (mediaRecorderRef.current) {
        mediaRecorderRef.current = null
      }
    }
  }, [])

  const initializeCamera = async () => {
    try {
      setError(null)

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        },
        audio: true
      })
      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        // Force the video to play
        videoRef.current.play().catch(console.error)

        // Add event listeners to ensure video loads
        videoRef.current.onloadedmetadata = () => {
          // Initialize watermark when video metadata is loaded
          if (videoRef.current && !watermarkRef.current) {
            watermarkRef.current = new VideoWatermark({
              text: 'Letterly Video Assignment',
              position: 'bottom-right',
              fontSize: 25,
              fontFamily: 'Arial, sans-serif',
              textColor: '#ffffff',
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              padding: 8,
              opacity: 0.9
            })

            // Initialize watermark with video dimensions
            watermarkRef.current.initialize(1280, 720)
          }
        }

        videoRef.current.onerror = () => {
          console.error('Camera stream error')
          setError('Failed to load camera stream')
        }
      }
    } catch (err) {
      console.error('Camera access error:', err)
      setError('No camera access, please retry')
    }
  }

  const startCountdown = () => {
    setCountdown(3)
    const countdownInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownInterval)
          startRecording()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const startRecording = () => {
    if (!streamRef.current || !videoRef.current || !watermarkRef.current) return

    try {
      // Start watermarking and get canvas stream
      canvasStreamRef.current = watermarkRef.current.startWatermarking(videoRef.current)

      // Combine canvas video stream with original audio stream
      const combinedStream = new MediaStream([
        ...canvasStreamRef.current.getVideoTracks(),
        ...streamRef.current.getAudioTracks()
      ])

      // Use browser-supported MIME type
      const options: MediaRecorderOptions = {}
      if (MediaRecorder.isTypeSupported(supportedMimeType)) {
        options.mimeType = supportedMimeType
      }

      const mediaRecorder = new MediaRecorder(combinedStream, options)
      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        // Use the same MIME type that was used for recording
        const actualMimeType = mediaRecorder.mimeType || supportedMimeType
        const videoBlob = new Blob(chunksRef.current, { type: actualMimeType })
        setRecordedVideo(videoBlob)
        setIsRecording(false)

        // Stop watermarking
        if (watermarkRef.current) {
          watermarkRef.current.stopWatermarking()
        }

        // Stop the recording timer
        if (recordingTimerRef.current) {
          clearInterval(recordingTimerRef.current)
          recordingTimerRef.current = null
        }
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)
      setError(null)

      // Start recording timer (clear any existing timer first)
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current)
        recordingTimerRef.current = null
      }

      // Use a more precise timer implementation
      const startTime = Date.now()
      recordingTimerRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000)
        setRecordingTime(elapsed)
      }, 1000)
    } catch (err) {
      console.error('Recording error:', err)
      setError('Failed to start recording')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
    }
  }

  const deleteRecording = () => {
    // Clear the recorded video from dialog data
    updateDialogData({
      recordedVideo: null,
      videoDuration: 0
    })

    // Clear local state
    setRecordedVideo(null)
    setIsRecording(false)
    setCountdown(0)
    setRecordingTime(0)

    // Stop watermarking if active
    if (watermarkRef.current) {
      watermarkRef.current.stopWatermarking()
    }

    // Stop the recording timer if it's running
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current)
      recordingTimerRef.current = null
    }

    // Clear any existing video chunks
    chunksRef.current = []

    // Stop any active media recorder
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current = null
    }

    // Clean up canvas stream
    if (canvasStreamRef.current) {
      canvasStreamRef.current.getTracks().forEach((track) => track.stop())
      canvasStreamRef.current = null
    }

    // Re-initialize camera for new recording
    initializeCamera()
  }

  const _handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type.startsWith('video/')) {
      if (file.size > 10 * 1024 * 1024) {
        // 10MB limit
        setError('File size must be less than 10MB')
        return
      }
      setRecordedVideo(file)
      setError(null)
    } else {
      setError('Please select a valid video file')
    }
  }

  const proceedToPreview = async () => {
    if (recordedVideo) {
      // Stop camera stream to free up resources
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
      }

      // Clear video element source
      if (videoRef.current) {
        videoRef.current.srcObject = null
      }

      // Extract actual video duration from the blob
      try {
        const videoUrl = URL.createObjectURL(recordedVideo)
        const tempVideo = document.createElement('video')
        tempVideo.src = videoUrl

        await new Promise((resolve, reject) => {
          tempVideo.onloadedmetadata = () => {
            const actualDuration = Math.floor(tempVideo.duration)
            URL.revokeObjectURL(videoUrl)

            // Store the recorded video in dialog data for the next step
            updateDialogData({
              recordedVideo: recordedVideo,
              videoDuration: actualDuration
            })
            onNext()
            resolve(actualDuration)
          }

          tempVideo.onerror = () => {
            URL.revokeObjectURL(videoUrl)
            // Fallback to rough estimate if metadata loading fails
            updateDialogData({
              recordedVideo: recordedVideo,
              videoDuration: Math.floor(recordedVideo.size / 100000) // Very rough estimate
            })
            onNext()
            reject(new Error('Failed to load video metadata'))
          }
        })
      } catch (error) {
        console.error('Error extracting video duration:', error)
        // Fallback to rough estimate
        updateDialogData({
          recordedVideo: recordedVideo,
          videoDuration: Math.floor(recordedVideo.size / 100000) // Very rough estimate
        })
        onNext()
      }
    }
  }

  const { assignmentName, essayWordLimitMin, essayWordLimitMax } = dialogData

  // Format duration from seconds to mm:ss
  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  // Format time for recording timer
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const toggleMirrorMode = () => {
    setIsMirrorMode(!isMirrorMode)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold mb-2">Video Recording</h3>
          <p className="text-sm text-gray-600 mb-4">
            Record your video response for: <strong>{assignmentName}</strong>
          </p>

          {/* Duration Requirements */}
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Duration Requirements:</h4>
            <div className="text-sm text-blue-800">
              <p>Minimum: {formatDuration(essayWordLimitMin || 5)}</p>
              <p>Maximum: {formatDuration(essayWordLimitMax || 600)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Video Preview/Recording Area */}
        <Card className="p-4">
          <h4 className="font-medium mb-4">Camera Preview</h4>
          <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
            {error ? (
              <div className="flex items-center justify-center h-full text-white">
                <div className="text-center">
                  <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">{error}</p>
                  <Button variant="outlined" onClick={initializeCamera} className="mt-2">
                    Retry Camera Access
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  style={{
                    transform: isMirrorMode ? 'scaleX(-1)' : 'scaleX(1)'
                  }}
                />

                {/* Countdown Overlay - Darker with larger text */}
                {countdown > 0 && (
                  <div
                    className="absolute inset-0 flex items-center justify-center z-10"
                    style={{ backgroundColor: 'rgba(0, 0, 0, 0.8)' }}
                  >
                    <div
                      className="text-white font-bold animate-pulse"
                      style={{ fontSize: '8rem', lineHeight: '1' }}
                    >
                      {countdown}
                    </div>
                  </div>
                )}

                {/* Mirror Mode Indicator */}
                {!error && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                      {isMirrorMode ? 'Mirror Mode' : 'Normal Mode'}
                    </div>
                  </div>
                )}

                {/* Recording Indicator with Timer */}
                {isRecording && (
                  <div className="absolute top-4 left-4 flex items-center space-x-2 text-white">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">REC</span>
                    <span className="text-sm font-mono bg-black bg-opacity-50 px-2 py-1 rounded">
                      {formatTime(recordingTime)}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Recording Controls */}
          <div className="mt-4 flex justify-center space-x-3">
            {/* Mirror Toggle Button */}
            {!error && (
              <Button
                onClick={toggleMirrorMode}
                disabled={!!error || isSubmissionClosed}
                className="flex items-center space-x-2"
                title={isSubmissionClosed ? 'Video has been submitted and cannot be modified' : ''}
              >
                <FlipHorizontal className="w-4 h-4 mr-2" />
                {isMirrorMode ? 'Normal View' : 'Mirror View'}
              </Button>
            )}

            {!isRecording && !recordedVideo && (
              <Button
                onClick={startCountdown}
                disabled={!!error || isSubmissionClosed}
                title={isSubmissionClosed ? 'Video has been submitted and cannot be modified' : ''}
              >
                <Camera className="w-4 h-4 mr-2" />
                Start Recording
              </Button>
            )}

            {isRecording && (
              <Button
                onClick={stopRecording}
                variant="secondary"
                disabled={isSubmissionClosed}
                title={isSubmissionClosed ? 'Video has been submitted and cannot be modified' : ''}
              >
                <Square className="w-4 h-4 mr-2" />
                Stop Recording
              </Button>
            )}

            {recordedVideo && (
              <>
                <Button
                  onClick={deleteRecording}
                  variant="outlined"
                  disabled={isSubmissionClosed}
                  title={isSubmissionClosed ? 'Video has been submitted and cannot be deleted' : ''}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete & Re-record
                </Button>
                <Button onClick={proceedToPreview} disabled={isSubmissionClosed}>
                  Preview Recording
                </Button>
              </>
            )}
            {isSubmissionClosed && (
              <div className="text-sm text-gray-600 italic px-4 py-2">
                Video has been submitted and cannot be modified
              </div>
            )}
          </div>
        </Card>

        {/* Assignment Instructions */}
        <Card className="p-4">
          <h4 className="font-medium mb-4">Assignment Instructions</h4>
          <div className="space-y-4">
            <div>
              <h5 className="font-medium text-sm mb-2">Assignment:</h5>
              <p className="text-sm text-gray-700">{assignmentName}</p>
            </div>

            <div>
              <h5 className="font-medium text-sm mb-2">Instructions:</h5>
              <div className="text-sm text-gray-700">
                <p>Please record a video response following the assignment requirements.</p>
                <p className="mt-2">
                  Make sure your video meets the duration requirements shown above.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
