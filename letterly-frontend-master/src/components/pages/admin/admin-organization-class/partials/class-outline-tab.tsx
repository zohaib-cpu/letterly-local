import React from 'react'
import { ClassTopicDto } from '@/services/LetterlyApi'
import { useClassTopics } from '@/services/query/useClassTopics'
import { useOrganization } from '@/hooks/useOrganization'
import { useClassId } from '@/hooks/useClassId'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ClassTopicRow } from './class-topic-row'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import { LESSON_STEPS } from '@/components/common/admin-lesson-dialog/steps'

export const ClassOutlineTab: React.FC = () => {
  const { organization } = useOrganization()
  const { classId } = useClassId()
  const { data, isPending, isError, error } = useClassTopics([
    organization,
    classId,
    {
      take: 100 // Get all class topics for the outline view
    }
  ])

  if (isError) {
    return <ViewError error={error} />
  }

  if (isPending) {
    return <ViewLoadingTable />
  }

  const classTopics = data?.rawData || []

  return (
    <div className="space-y-4">
      {/* Header with + Unit button */}
      <div className="flex justify-end">
        <DialogFormProvider
          steps={LESSON_STEPS({ currentClassId: classId, isEdit: false, isUnit: true })}
          header="Add New Unit"
          triggerButton={
            <Button className="gap-2">
              <Plus size={14} />
              Unit
            </Button>
          }
          initialDialogData={{}}
        />
      </div>

      {/* Class Topics and Assignments Table */}
      {classTopics.length === 0 ? (
        <div className="rounded-md border p-6 bg-white">
          <div>
            <div className="text-lg font-medium">No units yet</div>
            <div className="text-sm text-muted-foreground">
              Create a unit to start adding assignments to this class.
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-md border bg-white">
          <div className="divide-y">
            {classTopics.map((classTopic) => (
              <ClassTopicRow key={classTopic.id} classTopic={classTopic} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
