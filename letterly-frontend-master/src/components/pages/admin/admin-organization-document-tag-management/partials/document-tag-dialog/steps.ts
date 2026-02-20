import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { DocumentTagDialog } from './document-tag-dialog'
import { DocumentTagDialogProps } from './types'

export const DOCUMENT_TAG_STEPS = (props: DocumentTagDialogProps): DialogStep[] => [
  {
    content: React.createElement(DocumentTagDialog, props),
    dialogContentStyles: 'max-w-2xl'
  }
]
