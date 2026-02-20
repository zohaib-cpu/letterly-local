import React from 'react'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/utils/cn'
import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { DialogClassEdit } from '@/components/pages/admin/admin-organization-classes/partials/dialog-class/dialog-class-edit'
import { ClassDto } from '@/services/LetterlyApi'
import { createDocumentUrl } from '@/utils/create-document-url'
import { useOrganization } from '@/hooks/useOrganization'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CalendarIcon } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { differenceInDays, format } from 'date-fns'
import Link from 'next/link'
import { Routes } from '@/data/routes'
import { slugify } from '@/utils/slugify'
import { URL_PARAMS } from '@/data/url-params'
import { DialogClassDelete } from '@/components/pages/admin/admin-organization-classes/partials/dialog-class/dialog-class-delete'
import { useScope } from '@/hooks/useScope'

export const ClassBox = (props: ClassDto) => {
  const {
    className,
    active,
    description,
    smallPicture,
    largePicture,
    id,
    classType,
    studentsCount,
    coachesCount,
    coursesCount,
    topicsCount,
    startAt,
    endAt,
    order,
    createdAt
  } = props
  const { organization } = useOrganization()
  const { currentScope } = useScope()

  const imageUrl =
    smallPicture && 'id' in smallPicture
      ? createDocumentUrl(organization, smallPicture.id)
      : largePicture && 'id' in largePicture
        ? createDocumentUrl(organization, largePicture.id)
        : undefined

  return (
    <div
      className={cn(
        'h-full bg-white relative rounded-lg border border-gray-200 overflow-hidden shadow-sm'
      )}
    >
      <Link
        href={`${currentScope}${Routes.ADMIN_CLASSES}/${slugify(className)}?${URL_PARAMS.CLASS_ID}=${id}`}
        className="block relative"
      >
        <div
          className={cn('relative h-40 cursor-pointer hover:opacity-90 transition-opacity', {
            'bg-gradient-primary': !imageUrl
          })}
        >
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={`Background for ${className}`}
              layout="fill"
              objectFit="cover"
            />
          )}
          <p className="absolute w-[calc(100%-16px)] mx-2 text-center top-1/2 transform -translate-y-1/2 text-white text-xl font-semibold line-clamp-3">
            {className}
          </p>
          <Badge
            variant={active ? 'published' : 'feedback'}
            size="menu"
            className="absolute top-2 right-2"
          >
            {active ? 'Active' : 'Inactive'}
          </Badge>
        </div>
      </Link>
      {/* If the height of the image is changed - change it too! */}
      <div className="flex flex-col h-[calc(100%-160px)]">
        <div className="flex justify-between gap-2 p-3">
          <p className="text-sm line-clamp-2">{description}</p>
          <ActionsEllipsisDropdown triggerClassName="rotate-90">
            <DropdownMenuItem>
              <Link
                href={`${currentScope}${Routes.ADMIN_CLASSES}/${slugify(className)}?${URL_PARAMS.CLASS_ID}=${id}`}
              >
                View Class
              </Link>
            </DropdownMenuItem>
            <DialogClassEdit data={props} />
            <DialogClassDelete id={Number(id)} className={className} />
          </ActionsEllipsisDropdown>
        </div>
        <div className="mt-auto">
          <div className="flex px-3 items-center justify-between gap-x-4 gap-y-2 flex-wrap">
            {classType && <p className="text-xs text-secondary-950">{classType.classType}</p>}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button type="button" variant="icon" className="p-0 h-auto gap-2">
                  <CalendarIcon size={14} />
                  {startAt ? format(startAt, 'M/d/yyyy') : 'N/A'}
                </Button>
              </TooltipTrigger>
              <TooltipContent
                side="bottom"
                align="start"
                className="bg-secondary-950 p-3 rounded-lg shadow-lg border-0 w-64"
              >
                <p className="text-xs">
                  Created date: {createdAt ? format(createdAt, 'M/d/yyyy h:mma') : 'N/A'}
                </p>
                <p className="text-xs">
                  Starting date: {startAt ? format(startAt, 'M/d/yyyy h:mma') : 'N/A'}
                </p>
                <p className="text-xs">
                  Duration: {endAt && startAt ? differenceInDays(endAt, startAt) : 'N/A'}
                </p>
                <p className="text-xs">
                  End date: {endAt ? format(endAt, 'M/d/yyyy h:mma') : 'N/A'}
                </p>
              </TooltipContent>
            </Tooltip>
          </div>
          <p className="flex justify-between px-3 text-xs text-secondary-950 mb-2">
            Order <span className="font-bold">{order}</span>
          </p>
          <Card className="p-3 m-3 mt-0">
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              <p className="flex justify-between text-xs">
                Students: <span className="text-secondary-950 font-bold">{studentsCount}</span>
              </p>
              <p className="flex justify-between text-xs">
                Coaches: <span className="text-secondary-950 font-bold">{coachesCount}</span>
              </p>
              <p className="flex justify-between text-xs">
                Lessons: <span className="text-secondary-950 font-bold">{topicsCount}</span>
              </p>
              <p className="flex justify-between text-xs">
                Courses: <span className="text-secondary-950 font-bold">{coursesCount}</span>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
