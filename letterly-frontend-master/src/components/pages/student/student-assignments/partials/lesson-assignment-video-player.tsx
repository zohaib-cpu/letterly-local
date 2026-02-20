'use client'

import React from 'react'
import MuxPlayer from '@mux/mux-player-react'
import { DocumentDto } from '@/services/LetterlyApi'
import { Card } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'

interface LessonAssignmentVideoPlayerProps {
  videoDocument: DocumentDto
  playbackToken?: string
  tokenLoading: boolean
}

export const LessonAssignmentVideoPlayer: React.FC<LessonAssignmentVideoPlayerProps> = ({
  videoDocument,
  playbackToken,
  tokenLoading
}) => {
  if (tokenLoading || !playbackToken) {
    return (
      <Card className="p-6">
        <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </div>
      </Card>
    )
  }

  if (!videoDocument.muxVideo?.id) {
    return (
      <Card className="p-6">
        <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">Video not available</p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-0 overflow-hidden">
      <div className="aspect-video bg-black">
        <MuxPlayer
          playbackId={videoDocument.muxVideo.id}
          tokens={{
            playback: playbackToken,
            ...(videoDocument.muxVideo.thumbnail && { thumbnail: videoDocument.muxVideo.thumbnail })
          }}
          streamType="on-demand"
          metadata={{
            video_id: videoDocument.muxVideo.id,
            video_title: videoDocument.title || 'Lesson Video'
          }}
          style={{
            width: '100%',
            height: '100%'
          }}
        />
      </div>
    </Card>
  )
}
