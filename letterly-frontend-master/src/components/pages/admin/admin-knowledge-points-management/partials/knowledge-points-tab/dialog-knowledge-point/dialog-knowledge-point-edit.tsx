import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { KNOWLEDGE_POINTS_STEPS } from './steps'
import { KnowledgePointDto } from '@/services/LetterlyApi'

interface EditKnowledgePointProps {
  data: KnowledgePointDto
}

export const DialogKnowledgePointEdit: React.FC<EditKnowledgePointProps> = ({ data }) => {
  const { knowledgePointName } = data

  return (
    <DialogFormProvider
      steps={KNOWLEDGE_POINTS_STEPS({ isEdit: true })}
      header={`Edit '${knowledgePointName}' knowledge point`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          Edit Knowledge Point
        </DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
