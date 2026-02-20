import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { KNOWLEDGE_POINT_CLASSIFICATION_STEPS } from './steps'
import { KnowledgePointClassificationDto } from '@/services/LetterlyApi'

interface EditKnowledgePointClassificationProps {
  data: KnowledgePointClassificationDto
}

export const DialogKnowledgePointClassificationEdit: React.FC<
  EditKnowledgePointClassificationProps
> = ({ data }) => {
  const { knowledgePointClassificationName } = data

  return (
    <DialogFormProvider
      steps={KNOWLEDGE_POINT_CLASSIFICATION_STEPS({ isEdit: true })}
      header={`Edit '${knowledgePointClassificationName}' classification`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          Edit Classification
        </DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
