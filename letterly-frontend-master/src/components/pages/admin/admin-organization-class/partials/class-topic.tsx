import { DialogLessonEdit } from '@/components/common/admin-lesson-dialog/dialog-lesson-edit'
import { DialogLessonDelete } from '@/components/common/admin-lesson-dialog/dialog-lesson-delete'
import { DialogLessonCreate } from '@/components/common/admin-lesson-dialog/dialog-lesson-create'
import { TableAssignments } from '@/components/pages/admin/admin-organization-class/partials/table-assignments'
import React from 'react'
import { ClassTopicDto } from '@/services/LetterlyApi'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { URL_PARAMS } from '@/data/url-params'
import { AddAssignmentDropdown } from './add-assignment-dropdown'

export const ClassTopic: React.FC<{ tab: ClassTopicDto }> = (props) => {
  const { tab } = props

  const filterProps = useFiltersContext({
    ignoredParams: [URL_PARAMS.CLASS_ID, URL_PARAMS.CLASS_TOPIC_ID, URL_PARAMS.ASSIGNMENT_ID]
  })

  return (
    <>
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          <DialogLessonCreate />
          <DialogLessonEdit data={tab} />
          <DialogLessonDelete
            classId={tab.class.id}
            id={tab.id}
            title={tab.title}
            variant="outlinedButton"
          />
        </div>
        <div className="flex gap-4">
          <AddAssignmentDropdown classData={tab.class} classTopicData={tab} />
        </div>
      </div>
      <TableAssignments classTopicId={tab.id} {...filterProps} />
    </>
  )
}
