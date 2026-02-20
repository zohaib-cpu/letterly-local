import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Button } from '@/components/ui/button'
import { useSubmitToggleBookmark } from '../../pages/student/student-dashboard/hooks/useSubmitToggleBookmark'
import { Bookmark } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/utils/cn'
import { BOOKMARK_TYPE } from '@/data/bookmark-type'
import { ClassDto, ClassInMenuDto } from '@/services/LetterlyApi'
import { Routes } from '@/data/routes'
import { slugify } from '@/utils/slugify'
import { URL_PARAMS } from '@/data/url-params'
import { useOrganization } from '@/hooks/useOrganization'
import { createDocumentUrl } from '@/utils/create-document-url'

const classBoxVariants = cva('bg-white relative rounded-lg border border-gray-200', {
  variants: {
    orientation: {
      vertical: 'flex flex-col',
      horizontal: 'flex flex-row'
    }
  },
  defaultVariants: {
    orientation: 'vertical'
  }
})

export type ClassBoxProps = VariantProps<typeof classBoxVariants> &
  (ClassDto | ClassInMenuDto) & {
    isButtonDisabled: boolean
    currentScope: string
  }

export default function ClassBox({ orientation = 'vertical', ...props }: ClassBoxProps) {
  const { organization } = useOrganization()
  const { currentScope, className, description, id, bookmarkId, isButtonDisabled } = props

  const smallPicture = 'smallPicture' in props ? props.smallPicture : undefined
  const largePicture = 'largePicture' in props ? props.largePicture : undefined

  const toggleBookmark = useSubmitToggleBookmark(
    bookmarkId,
    id,
    className,
    BOOKMARK_TYPE.CLASS,
    description
  )

  const imageUrl =
    smallPicture && 'id' in smallPicture
      ? createDocumentUrl(organization, smallPicture.id)
      : largePicture && 'id' in largePicture
        ? createDocumentUrl(organization, largePicture.id)
        : undefined

  const isVertical = orientation === 'vertical'

  return (
    <div className={classBoxVariants({ orientation })}>
      <Link
        href={`${currentScope}${Routes.CURRENT_SCOPE_CLASSROOM}/${slugify(className)}?${URL_PARAMS.CLASS_ID}=${id}`}
        className={cn('absolute inset-0 z-10 rounded-lg')}
        aria-label={className}
      />
      <div
        className={cn(
          'relative',
          { 'bg-gradient-primary': !imageUrl },
          isVertical ? 'w-full h-40 rounded-t-lg' : 'min-w-[120px] rounded-l-lg'
        )}
      >
        {imageUrl && (
          <Image
            src={imageUrl}
            alt="Class"
            fill
            className={cn(
              'object-cover w-full h-full',
              isVertical ? 'rounded-t-lg' : 'rounded-l-lg'
            )}
          />
        )}
        <Button
          disabled={isButtonDisabled}
          className={cn(
            'absolute rounded px-2.5 py-2 cursor-pointer z-20 top-3 right-3 bg-primary-800'
          )}
          onClick={toggleBookmark}
          aria-label={bookmarkId != null ? 'Remove from bookmarks' : 'Add to bookmarks'}
        >
          <Bookmark
            className={cn(
              'h-4 w-4 font-normal',
              bookmarkId != null ? 'text-white fill-white' : 'text-white'
            )}
          />
        </Button>
      </div>
      <div className={cn('p-4 relative', !isVertical && 'flex-grow')}>
        <p className="text-sm text-gray-950 font-semibold line-clamp-1">{className}</p>
        <p className="mt-[5px] text-sm line-clamp-2">{description}</p>
      </div>
    </div>
  )
}
