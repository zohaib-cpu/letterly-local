import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { KnowledgePointClassificationDialog } from './partials/knowledge-point-classification-dialog'
import { KnowledgePointClassificationDialogProps } from './types'

export const KNOWLEDGE_POINT_CLASSIFICATION_STEPS = (
  props: KnowledgePointClassificationDialogProps
): DialogStep[] => [
  {
    content: React.createElement(KnowledgePointClassificationDialog, props),
    dialogContentStyles: 'max-w-md'
  }
]
