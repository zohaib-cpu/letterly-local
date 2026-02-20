import { useDocumentTagsTypes } from '@/services/query/useDocumentTagsTypes'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewError } from '../../view-error/view-error'
import { ViewLoadingFieldset } from '../../view-loading/view-loading-fieldset'
import { AssignmentDto, DocumentTagTypeDto } from '@/services/LetterlyApi'
import { DynamicField } from './dynamic-field'
import React from 'react'
import { Separator } from '@/components/ui/separator'
import { FORM_FIELD } from '../consts'
import { useGetDocumentsTagsById } from '@/services/query/useGetDocumentsTagsById'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'

export const AssignmentTagsTab = () => {
  const { organization } = useOrganization()
  const { dialogData } = useDialogContext<AssignmentDto>()
  const { id } = dialogData

  const { data: existingTagsData } = useGetDocumentsTagsById(
    [
      String(id),
      organization,
      {
        documentLinkIdTypeId: '3'
      }
    ],
    {
      refetchOnMount: true,
      enabled: !!id
    }
  )

  const { data, isPending, isError, error } = useDocumentTagsTypes([
    organization,
    {
      take: 50
    }
  ])

  if (isError) {
    return <ViewError error={error} />
  }

  if (isPending) {
    return <ViewLoadingFieldset />
  }

  const assignmentTags = data.rawData.data.filter(
    (item: DocumentTagTypeDto) => item.documentTagTypeScope?.code === 'ASSIGNMENT_TIME'
  )

  return (
    <div className="space-y-4">
      {assignmentTags.map((tag, index) => {
        const hasKeywordValue = tag.keywordValue !== null
        // @ts-expect-error - types
        const existingData = existingTagsData?.rawData.find(
          // @ts-expect-error - types
          (item) => Number(item?.documentTagType?.id) === Number(tag.id)
        )

        return (
          <React.Fragment key={tag.id}>
            <DynamicField
              fieldConfig={tag}
              name={`${FORM_FIELD.DOCUMENT_TAGS}.${index}.metaDataValue`}
              disabled={hasKeywordValue}
              additionalData={existingData}
            />
            <Separator className="m-0" />
          </React.Fragment>
        )
      })}
    </div>
  )
}
