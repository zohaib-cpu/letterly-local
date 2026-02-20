/**
 * Demo component to showcase video watermark functionality
 * This can be used for testing and demonstration purposes
 */

import React, { useRef, useEffect, useState } from 'react'
import { VideoWatermark } from './video-watermark'

interface WatermarkDemoProps {
  width?: number
  height?: number
  showPreview?: boolean
}

export const WatermarkDemo: React.FC<WatermarkDemoProps> = ({
  width = 640,
  height = 360,
  showPreview = true
}) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const watermarkRef = useRef<VideoWatermark | null>(null)
  const [isRecording, setIsRecording] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)

  useEffect(() => {
    const initializeDemo = async () => {
      try {
        // Get camera stream
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { width, height },
          audio: false
        })
        setStream(mediaStream)

        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream
          videoRef.current.play()

          // Initialize watermark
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

          watermarkRef.current.initialize(width, height)

          // Start watermarking for preview
          if (showPreview && canvasRef.current) {
            const canvasStream = watermarkRef.current.startWatermarking(videoRef.current)
            canvasRef.current.srcObject = canvasStream
            canvasRef.current.play()
          }
        }
      } catch (error) {
        console.error('Failed to initialize demo:', error)
      }
    }

    initializeDemo()

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
      if (watermarkRef.current) {
        watermarkRef.current.destroy()
      }
    }
  }, [width, height, showPreview])

  const toggleRecording = () => {
    if (isRecording) {
      if (watermarkRef.current) {
        watermarkRef.current.stopWatermarking()
      }
      setIsRecording(false)
    } else {
      if (watermarkRef.current && videoRef.current) {
        watermarkRef.current.startWatermarking(videoRef.current)
        setIsRecording(true)
      }
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Original Video */}
        <div>
          <h3 className="text-sm font-medium mb-2">Original Video</h3>
          <video
            ref={videoRef}
            width={width}
            height={height}
            className="border rounded"
            autoPlay
            muted
            playsInline
          />
        </div>

        {/* Watermarked Video */}
        {showPreview && (
          <div>
            <h3 className="text-sm font-medium mb-2">Watermarked Video</h3>
            <video
              ref={canvasRef}
              width={width}
              height={height}
              className="border rounded"
              autoPlay
              muted
              playsInline
            />
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex gap-2">
        <button
          onClick={toggleRecording}
          className={`px-4 py-2 rounded ${
            isRecording ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'
          }`}
        >
          {isRecording ? 'Stop Watermarking' : 'Start Watermarking'}
        </button>
      </div>

      {/* Watermark Configuration */}
      <div className="text-sm text-gray-600">
        <p>
          <strong>Watermark Text:</strong> Letterly Video Assignment
        </p>
        <p>
          <strong>Position:</strong> Bottom Right
        </p>
        <p>
          <strong>Style:</strong> White text on semi-transparent black background
        </p>
      </div>
    </div>
  )
}
