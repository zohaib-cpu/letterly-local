import React from 'react'
import Image from 'next/image'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '../../../../ui/accordion'
import { Badge } from '../../../../ui/badge'
import { cn } from '../../../../../utils/cn'
import { Card } from '../../../../ui/card'
import { ClassDto } from '../../../../../services/LetterlyApi'
import Link from 'next/link'
import { Button } from '../../../../ui/button'
import { Routes } from '../../../../../data/routes'
import { ScrollArea } from '../../../../ui/scroll-area'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { slugify } from '../../../../../utils/slugify'
import { URL_PARAMS } from '../../../../../data/url-params'
import { createDocumentUrl } from '../../../../../utils/create-document-url'

const ClassGuideBox = ({ ...props }: ClassDto) => {
  const { organization } = useOrganization()
  const { active, className, smallPicture, largePicture, description, students, id } = props

  const imageUrl =
    smallPicture && 'id' in smallPicture
      ? createDocumentUrl(organization, smallPicture.id)
      : largePicture && 'id' in largePicture
        ? createDocumentUrl(organization, largePicture.id)
        : undefined

  return (
    <div
      className={cn(
        'h-fit bg-white relative rounded-lg border border-gray-200 overflow-hidden shadow-sm',
        {
          grayscale: !active
        }
      )}
    >
      <div
        className={cn('relative h-40', {
          'bg-gradient-primary': !imageUrl
        })}
      >
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={`Background for ${className}`}
            layout="fill"
            objectFit="cover"
            className={cn({
              'opacity-70': !active
            })}
          />
        )}
        <Badge
          variant={active ? 'published' : 'feedback'}
          size="menu"
          className="absolute top-2 right-2"
        >
          {active ? 'Active' : 'Inactive'}
        </Badge>
        <p className="absolute w-[calc(100%-16px)] mx-2 text-center top-1/2 transform -translate-y-1/2 text-white text-xl font-semibold line-clamp-3">
          {className}
        </p>
      </div>
      <div className="p-3">
        <p className="text-sm line-clamp-2">{description}</p>
      </div>
      <Card className="mx-3 mb-3">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="students">
            <AccordionTrigger className="px-3 py-2 text-xs text-gray-500 flex-row-reverse justify-end">
              <span className="ml-auto font-medium">{students.length}</span>
              <span className="flex items-center text-gray-500 ml-1">Students</span>
            </AccordionTrigger>
            <AccordionContent>
              <ScrollArea
                className={cn('w-full', {
                  'h-[100px]': students.length > 2
                })}
              >
                <ul className="px-4 py-2 space-y-1">
                  {students.map((student, index) => (
                    <li key={index} className="flex justify-between items-center text-sm">
                      <span>{student.fullUserName}</span>
                      {/* TODO: we should fix the buttons to set the asChild props */}
                      <Button variant="link">
                        <Link
                          href={`/${organization}${Routes.COACH_INSIGHTS}?${URL_PARAMS.STUDENT_ID}=${student.id}`}
                        >
                          View Details
                        </Link>
                      </Button>
                    </li>
                  ))}
                </ul>
              </ScrollArea>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Card>
      <div className="p-3">
        <Button>
          <Link
            href={`/${organization}${Routes.COACH_CLASSROOM_GUIDES}/${slugify(className)}?${URL_PARAMS.CLASS_ID}=${id}`}
          >
            View class
          </Link>
        </Button>
      </div>
    </div>
  )
}

export default ClassGuideBox
