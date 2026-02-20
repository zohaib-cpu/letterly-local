import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'

import { ClassTopicDto } from '@/services/LetterlyApi'
import { filterDocuments } from '@/utils/filterDocuments'
import ReadingMaterials from '@/components/common/form/dialog-form/partials/reading-materials'
import Image from 'next/image'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'

export const DetailsLesson = () => {
  const { dialogData } = useDialogContext<ClassTopicDto>()

  const {
    title,
    publicationType,
    description,
    documents,
    image,
    coach,
    archive,
    closed,
    active,
    class: classObject
  } = dialogData

  const { studentDocuments: studentClassTopicDocuments, coachDocuments: coachClassTopicDocuments } =
    filterDocuments(documents)

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Class Name</div>
          <div className="font-medium">
            <div className="flex items-center gap-2">
              {classObject ? classObject.className : '-'}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Class Coach</div>
          <div className="font-medium">
            <div className="flex items-center gap-2">{coach ? coach.fullUserName : '-'}</div>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Lesson Name</div>
          <div className="font-medium">
            <div className="flex items-center gap-2">{title}</div>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Publication Type</div>
          <div className="font-medium">
            <div className="flex items-center gap-2">
              {publicationType ? publicationType.publicationType : '-'}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Description</div>
          <div className="font-medium">
            <div className="flex items-center gap-2">{description}</div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="text-sm font-medium text-gray-500">Status</div>
          <div className="flex flex-row gap-4">
            <div className="flex items-center space-x-2">
              <Label>Active</Label>
              <Switch disabled checked={active} />
            </div>
            <div className="flex items-center space-x-2">
              <Label>Closed</Label>
              <Switch disabled checked={closed} />
            </div>
            <div className="flex items-center space-x-2">
              <Label>Archived</Label>
              <Switch disabled checked={archive} />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <ReadingMaterials
            documents={studentClassTopicDocuments}
            title="Student Lesson materials:"
          />
        </div>
        <div className="flex flex-col gap-1">
          <ReadingMaterials documents={coachClassTopicDocuments} title="Coach Lesson materials:" />
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Lesson Picture</div>
          {image ? (
            <div className="relative h-40">
              <Image
                src={`/api/${image.documentUrl}`}
                alt={`Test`}
                layout="fill"
                objectFit="cover"
              />
            </div>
          ) : (
            <div>-</div>
          )}
        </div>
      </div>
    </div>
  )
}
