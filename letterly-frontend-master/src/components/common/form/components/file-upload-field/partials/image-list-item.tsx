import React from 'react'
import Image from 'next/image'
import { cn } from '@/utils/cn'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'
import { documentUrlwithApi } from '@/utils/document-url-with-api'

interface ImageListItemProps {
  file: { name: string; url: string } | { documentUrl: string; title: string }
  onReplace: () => void
  onRemove: () => void
  className?: string
  classNameImage?: string
}

export const ImageListItem: React.FC<ImageListItemProps> = ({
  file,
  onReplace,
  onRemove,
  className,
  classNameImage
}) => {
  const url = 'documentUrl' in file ? documentUrlwithApi(file.documentUrl) : file.url
  const fileName = 'title' in file ? file.title : file.name

  return (
    <li className={cn('space-y-2', className)}>
      <div className={cn('relative aspect-video', classNameImage)}>
        <Image
          src={url}
          alt={fileName}
          fill
          className={cn('object-cover rounded-lg border')}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <Button
          onClick={onRemove}
          size="icon"
          className="absolute -top-2 -right-2 h-6 w-6 bg-gray-300"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <Button onClick={onReplace} variant="link" type="button" className="p-0 h-auto font-normal">
        Change image
      </Button>
    </li>
  )
}
