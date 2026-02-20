import React from 'react'
import MuxPlayer from '@mux/mux-player-react'
import { MuxVideoDto } from '../../../services/LetterlyApi'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Button } from '@/components/ui/button'

interface AdvancedMuxPlayerProps {
  muxVideo: MuxVideoDto
  fileName: string
  buttonText?: string
}

export const MuxVideoPlayer: React.FC<AdvancedMuxPlayerProps> = (props) => {
  const { muxVideo, fileName, buttonText = 'View' } = props

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" className="px-0">
          {buttonText}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader className="mb-2">
          <DialogTitle>{fileName}</DialogTitle>
        </DialogHeader>
        <MuxPlayer
          tokens={{
            playback: muxVideo.playback,
            thumbnail: muxVideo.thumbnail
          }}
          playbackId={muxVideo.id}
          metadata={{
            video_id: muxVideo.id,
            video_title: fileName
          }}
          className=" aspect-video"
        />
      </DialogContent>
    </Dialog>
  )
}
