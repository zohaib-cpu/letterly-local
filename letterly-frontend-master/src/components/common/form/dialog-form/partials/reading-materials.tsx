import React, { useState } from 'react'
import PDFIcon from 'assets/pdf-icon.svg'
import WordIcon from 'assets/word-icon.svg'
import VideoPlayerIcon from 'assets/video-player.svg'
import { useViewDocument } from '@/hooks/useViewDocument'
import { useDownloadDocument } from '@/hooks/useDownloadDocument'
import { DocumentDto } from '@/services/LetterlyApi'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
import { MuxVideoPlayer } from '../../../mux-video-player/mux-video-player'

export interface ReadingMaterialsProps {
  documents: DocumentDto[]
  title?: string
  titleVariant?: 'default' | 'large'
  icon?: React.ReactNode
}

export default function ReadingMaterials({
  documents,
  title,
  titleVariant = 'default',
  icon
}: ReadingMaterialsProps) {
  const { handleView } = useViewDocument()
  const { handleDownload } = useDownloadDocument()

  const [loadingViewId, setLoadingViewId] = useState<number | null>(null)
  const [loadingDownloadId, setLoadingDownloadId] = useState<number | null>(null)

  const renderFileIcon = (icon: string) => {
    const iconLower = icon.toLowerCase()

    if (iconLower.includes('pdf-icon')) {
      return <PDFIcon className="w-6 h-6 mr-2" />
    } else if (iconLower.includes('movie-icon')) {
      return <VideoPlayerIcon className="w-6 h-6 mr-2" />
    } else {
      return <WordIcon className="w-6 h-6 mr-2" />
    }
  }
  const handleViewWithLoading = async (documentUrl: string, docId: number) => {
    setLoadingViewId(docId)
    try {
      await handleView(documentUrl)
    } finally {
      setLoadingViewId(null)
    }
  }

  const handleDownloadWithLoading = async (doc: DocumentDto) => {
    setLoadingDownloadId(doc.id)
    try {
      await handleDownload(doc)
    } finally {
      setLoadingDownloadId(null)
    }
  }

  if (!documents.length) {
    return null
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-row gap-2 items-center">
        {icon && icon}
        {title && (
          <p
            className={cn('text-xs font-bold', {
              'text-lg': titleVariant === 'large'
            })}
          >
            {title}
          </p>
        )}
      </div>
      <ul>
        {documents.map((doc) => (
          <li
            key={doc.id}
            className="flex items-center justify-between py-3 px-4 border-b-2 sm:px-6"
          >
            <span className="flex items-center text-sm">
              {renderFileIcon(doc.documentType.icon)}
              {`${doc.title}`}
            </span>
            {doc.published && (
              <div className="gap-2 flex">
                {doc.documentType.code.toLowerCase().includes('pdf') && (
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => handleViewWithLoading(doc.documentUrl, doc.id)}
                    disabled={loadingViewId === doc.id}
                    className="p-0 h-auto"
                  >
                    {loadingViewId === doc.id ? 'Loading...' : 'View'}
                  </Button>
                )}
                {doc.muxVideo && <MuxVideoPlayer muxVideo={doc.muxVideo} fileName={doc.title} />}
                {doc.isDownloadable && (
                  <Button
                    type="button"
                    onClick={() => handleDownloadWithLoading(doc)}
                    disabled={loadingDownloadId === doc.id}
                    variant="link"
                    className="p-0 h-auto"
                  >
                    {loadingDownloadId === doc.id ? 'Loading...' : 'Download'}
                  </Button>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
