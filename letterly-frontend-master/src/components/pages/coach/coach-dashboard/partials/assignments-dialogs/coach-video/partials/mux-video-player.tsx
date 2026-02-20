import React, { useRef, useEffect, useImperativeHandle, forwardRef } from 'react'
import MuxPlayer from '@mux/mux-player-react'

interface MuxVideoPlayerProps {
  playbackId: string
  playbackToken: string
  thumbnailToken?: string
  onTimeUpdate?: (time: number) => void
  onDurationChange?: (duration: number) => void
}

export interface MuxVideoPlayerRef {
  seekTo: (time: number) => void
  play: () => void
}

export const MuxVideoPlayer = forwardRef<MuxVideoPlayerRef, MuxVideoPlayerProps>(
  ({ playbackId, playbackToken, thumbnailToken, onTimeUpdate, onDurationChange }, ref) => {
    const playerRef = useRef<any>(null)

    useImperativeHandle(ref, () => ({
      seekTo: (time: number) => {
        const player = playerRef.current
        if (player) {
          player.currentTime = time
        }
      },
      play: () => {
        const player = playerRef.current
        if (player) {
          player.play()
        }
      }
    }))

    useEffect(() => {
      const player = playerRef.current
      if (!player) return

      const handleTimeUpdate = () => {
        if (onTimeUpdate) {
          onTimeUpdate(player.currentTime)
        }
      }

      const handleLoadedMetadata = () => {
        if (onDurationChange) {
          onDurationChange(player.duration)
        }
      }

      const handleError = (_e: any) => {
        // Handle error silently
      }

      player.addEventListener('timeupdate', handleTimeUpdate)
      player.addEventListener('loadedmetadata', handleLoadedMetadata)
      player.addEventListener('error', handleError)

      return () => {
        player.removeEventListener('timeupdate', handleTimeUpdate)
        player.removeEventListener('loadedmetadata', handleLoadedMetadata)
        player.removeEventListener('error', handleError)
      }
    }, [onTimeUpdate, onDurationChange])

    return (
      <MuxPlayer
        ref={playerRef}
        playbackId={playbackId}
        tokens={{
          playback: playbackToken,
          ...(thumbnailToken && { thumbnail: thumbnailToken })
        }}
        streamType="on-demand"
        metadata={{
          video_id: playbackId,
          video_title: 'Student Video Submission'
        }}
        style={{
          width: '100%',
          height: '100%'
        }}
        onError={(_e) => {
          // Handle error silently
        }}
      />
    )
  }
)

MuxVideoPlayer.displayName = 'MuxVideoPlayer'
