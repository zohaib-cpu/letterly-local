import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { KnowledgePointOwnerDialog } from './partials/knowledge-point-dialog'

export const KNOWLEDGE_POINT_OWNER_STEPS = (): DialogStep[] => [
  {
    content: React.createElement(KnowledgePointOwnerDialog)
  }
]
