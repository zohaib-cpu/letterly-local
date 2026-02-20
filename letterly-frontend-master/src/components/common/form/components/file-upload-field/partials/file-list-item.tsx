import React from 'react'
import { File } from 'lucide-react'
import { Button } from '@/components/ui/button'
import PDFIcon from 'assets/pdf-icon.svg'
import VideoPlayerIcon from 'assets/video-player.svg'
import WordIcon from 'assets/word-icon.svg'
import { MuxVideoDto } from '@/services/LetterlyApi'
import { MuxVideoPlayer } from '@/components/common/mux-video-player/mux-video-player'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

export const getFileIcon = (fileName: string, extension: string | undefined) => {
  switch (extension) {
    case 'pdf':
      return <PDFIcon className="w-6 h-6 mr-2" />
    case 'doc':
    case 'docx':
      return <WordIcon className="w-6 h-6 mr-2" />
    case 'mp4':
      return <VideoPlayerIcon />
    default:
      return <File className="w-6 h-6 mr-2 text-gray-400" />
  }
}

export const FileListItem: React.FC<{
  fileName: string
  muxVideo?: MuxVideoDto
  id: string
  setFileDownloadable: (value: boolean) => void
  isDownloadable: boolean
  isDownloadableSwitch?: boolean
  isInitial?: boolean
  onReplace: () => void
  onRemove: () => void
}> = ({
  fileName,
  onReplace,
  onRemove,
  muxVideo,
  setFileDownloadable,
  id,
  isDownloadable,
  isDownloadableSwitch = true,
  isInitial
}) => {
  const extension = fileName.split('.').pop()?.toLowerCase()

  return (
    <li className="flex border-b rounded flex-col">
      <div className="flex items-center flex-1 pl-4">
        <div className="flex items-center gap-2">
          {getFileIcon(fileName, extension)}
          <span className="text-sm truncate max-w-[200px]">{fileName}</span>
        </div>
      </div>
      <div className="flex gap-2 pr-4 ml-auto">
        {muxVideo && <MuxVideoPlayer fileName={fileName} muxVideo={muxVideo} />}
        <Button
          type="button"
          variant="link"
          onClick={onReplace}
          title="Change file"
          className="px-0"
        >
          Change
        </Button>
        <Button
          type="button"
          variant="link"
          onClick={onRemove}
          title="Remove file"
          className="px-0"
        >
          Remove
        </Button>
        {isDownloadableSwitch && (
          <div className="flex flex-col items-center space-y-2">
            <Switch
              id={id}
              defaultChecked={isDownloadable}
              onCheckedChange={setFileDownloadable}
              disabled={isInitial}
            />

            <Label
              htmlFor={id}
              className="text-secondary font-normal text-xs hover:text-secondary-600 disabled:text-gray-400 underline"
            >
              Downloadable
            </Label>
          </div>
        )}
      </div>
    </li>
  )
}
