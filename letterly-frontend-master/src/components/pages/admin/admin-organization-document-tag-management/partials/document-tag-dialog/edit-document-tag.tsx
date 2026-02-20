import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { DOCUMENT_TAG_STEPS } from './steps'
import { DocumentTagTypeDto } from '@/services/LetterlyApi'

interface EditDocumentTagProps {
  data: DocumentTagTypeDto
}

export const EditDocumentTag: React.FC<EditDocumentTagProps> = ({ data }) => {
  const { documentTagName } = data

  return (
    <DialogFormProvider
      steps={DOCUMENT_TAG_STEPS({ isEdit: true })}
      header={`Edit '${documentTagName}' Tag`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit Tag</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
