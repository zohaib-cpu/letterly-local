import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Maximize2, Minimize2, Camera, Square, Trash2, Play } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { useFormContext } from 'react-hook-form'
import { VideoAssignmentsData } from '../../types'
import { StudentVideoFormData } from '../schemas'
import { VideoWatermark } from '../utils/video-watermark'
import { getSupportedVideoMimeType } from '../utils/video-format-utils'
import ViewLoadingVideo from '@/components/common/view-loading/view-loading-video'

interface VideoDraftSectionProps {
  closed: boolean
  isMaximizedEditor: boolean
  toggleEditorSize: () => void
  editorHeight: number
  isParentScope?: boolean
}

export const VideoDraftSection: React.FC<VideoDraftSectionProps> = ({
  closed,
  isMaximizedEditor,
  toggleEditorSize,
  editorHeight: _editorHeight,
  isParentScope: _isParentScope
}) => {
  const { dialogData: _dialogData, updateDialogData } = useDialogContext<VideoAssignmentsData>()
  const { setValue, watch, trigger } = useFormContext<StudentVideoFormData>()
  const [isRecording, setIsRecording] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [recordedVideo, setRecordedVideo] = useState<Blob | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [recordingTime, setRecordingTime] = useState(0)
  const [showPlayButton, setShowPlayButton] = useState(false)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [videoError, setVideoError] = useState<string | null>(null)

  // Watch the form field to debug
  const formVideo = watch('video')

  // Get supported MIME type for this browser
  const supportedMimeType = getSupportedVideoMimeType()

  // Ensure form field stays in sync with recorded video
  useEffect(() => {
    if (recordedVideo && !formVideo) {
      setValue('video', recordedVideo)
      trigger('video')
    }
  }, [recordedVideo, formVideo, setValue, trigger])

  // Force form field update whenever recordedVideo changes
  useEffect(() => {
    if (recordedVideo) {
      setValue('video', recordedVideo)
      trigger('video')
    }
  }, [recordedVideo, setValue, trigger])

  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null)
  const watermarkRef = useRef<VideoWatermark | null>(null)
  const canvasStreamRef = useRef<MediaStream | null>(null)

  // Initialize camera on component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      initializeCamera()
    }, 100)

    return () => {
      clearTimeout(timer)
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
      }
      if (canvasStreamRef.current) {
        canvasStreamRef.current.getTracks().forEach((track) => track.stop())
        canvasStreamRef.current = null
      }
      if (watermarkRef.current) {
        watermarkRef.current.destroy()
        watermarkRef.current = null
      }
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current)
        recordingTimerRef.current = null
      }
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
        videoRef.current.play().catch(console.error)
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
        setVideoError(null)

        // Update the form field with the recorded video
        setValue('video', videoBlob)
        // Trigger form validation to update the error state
        trigger('video')
        setIsRecording(false)
        setShowPlayButton(true) // Show play button instead of auto-playing

        // Stop watermarking
        if (watermarkRef.current) {
          watermarkRef.current.stopWatermarking()
        }

        if (recordingTimerRef.current) {
          clearInterval(recordingTimerRef.current)
          recordingTimerRef.current = null
        }
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)
      setError(null)

      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current)
        recordingTimerRef.current = null
      }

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

  const playRecording = () => {
    setShowPlayButton(false)
    // The video will automatically play when showPlayButton becomes false
  }

  const deleteRecording = () => {
    updateDialogData({
      recordedVideo: null,
      videoDuration: 0
    })
    // Clear recordedVideo first - useEffect will handle URL cleanup
    setRecordedVideo(null)
    setShowPlayButton(false)

    // Clear the form field
    setValue('video', null as any)
    // Trigger form validation to update the error state
    trigger('video')
    setIsRecording(false)
    setCountdown(0)
    setRecordingTime(0)

    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current)
      recordingTimerRef.current = null
    }

    chunksRef.current = []
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current = null
    }
    initializeCamera()
  }

  // Create video URL when recordedVideo changes
  useEffect(() => {
    if (recordedVideo && !videoUrl) {
      const newVideoUrl = URL.createObjectURL(recordedVideo)
      setVideoUrl(newVideoUrl)
    } else if (!recordedVideo && videoUrl) {
      // Clean up URL when video is removed
      URL.revokeObjectURL(videoUrl)
      setVideoUrl(null)
      setVideoError(null)
    }

    return () => {
      // Cleanup on unmount
      if (videoUrl) {
        URL.revokeObjectURL(videoUrl)
      }
    }
  }, [recordedVideo]) // eslint-disable-line react-hooks/exhaustive-deps

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }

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

      <Card className="rounded-lg border bg-white shadow-sm border-primary p-4">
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
          ) : recordedVideo ? (
            // Show recorded video player
            <>
              {videoError ? (
                <div className="flex items-center justify-center h-full text-white">
                  <div className="text-center">
                    <p className="text-sm mb-2">{videoError}</p>
                    <Button
                      variant="outlined"
                      onClick={() => {
                        if (videoUrl) {
                          URL.revokeObjectURL(videoUrl)
                        }
                        const newUrl = URL.createObjectURL(recordedVideo)
                        setVideoUrl(newUrl)
                        setVideoError(null)
                      }}
                      className="mt-2"
                    >
                      Retry Playback
                    </Button>
                  </div>
                </div>
              ) : videoUrl ? (
                <video
                  key={recordedVideo.size + recordedVideo.type} // Force re-render when video changes
                  src={videoUrl}
                  controls
                  autoPlay={!showPlayButton}
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  onLoadedData={() => {
                    setVideoError(null)
                  }}
                  onError={(e) => {
                    console.error('Video load error:', e)
                    const videoElement = e.currentTarget
                    const error = videoElement.error
                    let errorMessage = 'Failed to load video'

                    if (error) {
                      switch (error.code) {
                        case error.MEDIA_ERR_ABORTED:
                          errorMessage = 'Video loading was aborted'
                          break
                        case error.MEDIA_ERR_NETWORK:
                          errorMessage = 'Network error while loading video'
                          break
                        case error.MEDIA_ERR_DECODE:
                          errorMessage = 'Video format not supported. Please try recording again.'
                          break
                        case error.MEDIA_ERR_SRC_NOT_SUPPORTED:
                          errorMessage = 'Video format not supported by your browser'
                          break
                        default:
                          errorMessage = 'Unknown video error occurred'
                      }
                    }
                    setVideoError(errorMessage)
                  }}
                  onLoadStart={() => {
                    setVideoError(null)
                  }}
                />
              ) : (
                <ViewLoadingVideo />
              )}

              {showPlayButton && (
                <div
                  className="absolute inset-0 flex items-center justify-center z-10"
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
                >
                  <Button
                    onClick={playRecording}
                    className="bg-primary hover:bg-primary-600 text-white px-6 py-3 text-lg font-semibold rounded-lg shadow-lg"
                  >
                    <Play className="w-6 h-6 mr-2" />
                    Play Recording
                  </Button>
                </div>
              )}

              <div className="absolute top-4 left-4">
                <div className="bg-green-600 bg-opacity-80 text-white px-2 py-1 rounded text-xs">
                  ✓ Recorded
                </div>
              </div>

              {/* Debug info */}
              <div className="absolute bottom-4 left-4">
                <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                  Size: {Math.round(recordedVideo.size / 1024)}KB
                </div>
              </div>
            </>
          ) : (
            // Show live camera feed
            <>
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover"
              />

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

        {/* Controls below video preview */}
        <div className="mt-4 flex justify-center space-x-3">
          {!isRecording && !recordedVideo && (
            <Button
              onClick={startCountdown}
              disabled={!!error || closed}
              className="inline-flex items-center justify-center whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-70 disabled:cursor-not-allowed bg-primary rounded-xl text-sm font-bold text-white hover:bg-primary-600 h-10 px-4 py-2 border-2 border-primary-600 hover:border-primary-700"
              title={closed ? 'Video has been submitted and cannot be modified' : ''}
            >
              Start Recording
            </Button>
          )}
          {isRecording && (
            <Button
              onClick={stopRecording}
              disabled={closed}
              className="!bg-red-600 !text-white hover:!bg-red-700 !border-red-700 disabled:opacity-70 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#dc2626', color: 'white', borderColor: '#b91c1c' }}
              title={closed ? 'Video has been submitted and cannot be modified' : ''}
            >
              <Square className="w-4 h-4 mr-2" />
              Stop Recording
            </Button>
          )}
          {recordedVideo && (
            <Button
              onClick={deleteRecording}
              disabled={closed}
              className="inline-flex items-center justify-center whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-70 disabled:cursor-not-allowed bg-gray-600 rounded-xl text-sm font-bold text-white hover:bg-gray-700 h-10 px-4 py-2 border-2 border-gray-700 hover:border-gray-800"
              title={closed ? 'Video has been submitted and cannot be deleted' : ''}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete & Re-record
            </Button>
          )}
          {closed && (
            <div className="text-sm text-gray-600 italic px-4 py-2">
              Video has been submitted and cannot be modified
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
