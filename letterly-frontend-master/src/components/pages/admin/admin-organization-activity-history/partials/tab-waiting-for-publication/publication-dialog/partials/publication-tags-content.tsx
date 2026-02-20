import { Separator } from '@/components/ui/separator'
import React from 'react'
import { DynamicField } from '@/components/common/admin-assignment-dialog/partials/dynamic-field'
import { DocumentTagTypeDto } from '@/services/LetterlyApi'
import { FORM_FIELD } from '../consts'

interface PublicationTagsContentProps {
  filteredData: DocumentTagTypeDto[]
}

export const PublicationTagsContent = ({ filteredData }: PublicationTagsContentProps) => {
  return (
    <React.Fragment>
      {filteredData.map((tag, index) => {
        const hasKeywordValue = tag.keywordValue !== null

        return (
          <React.Fragment key={tag.id}>
            <DynamicField
              fieldConfig={tag}
              name={`${FORM_FIELD.PUBLICATION_TAGS}.${index}.metaDataValue`}
              disabled={hasKeywordValue}
            />
            <Separator className="m-0" />
          </React.Fragment>
        )
      })}
    </React.Fragment>
  )
}
