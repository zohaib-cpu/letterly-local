import { Separator } from '@/components/ui/separator'
import React from 'react'
import { DynamicField } from '@/components/common/admin-assignment-dialog/partials/dynamic-field'
import { FORM_FIELD } from '../consts'

interface AssignmentTagsContentProps {
  filteredData: any[]
}

export const AssignmentTagsContent = ({ filteredData }: AssignmentTagsContentProps) => {
  return (
    <React.Fragment>
      {filteredData.map((tag, index) => {
        return (
          <React.Fragment key={tag.id}>
            <DynamicField
              fieldConfig={tag}
              name={`${FORM_FIELD.ASSIGNMENT_TAGS}.${index}.metaDataValue`}
              disabled={true}
            />
            <Separator className="m-0" />
          </React.Fragment>
        )
      })}
    </React.Fragment>
  )
}
