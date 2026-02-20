import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { PublicationDialog } from './publication-dialog'

export const PUBLICATION_STEPS = (): DialogStep[] => [
  {
    content: React.createElement(PublicationDialog),
    dialogContentStyles: 'max-w-md'
  }
]
