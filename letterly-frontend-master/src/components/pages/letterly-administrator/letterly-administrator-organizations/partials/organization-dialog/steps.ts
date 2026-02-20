import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { OrganizationDialog } from './partials/organization-dialog'
import { OrganizationDetails } from './partials/organization-details'
import { OrganizationDialogProps } from './types'

export const ORGANIZATION_STEPS = (props: OrganizationDialogProps): DialogStep[] => [
  {
    content: React.createElement(OrganizationDialog, props),
    dialogContentStyles: 'max-w-2xl'
  }
]

export const ORGANIZATION_DETAILS_STEPS: DialogStep[] = [
  {
    content: React.createElement(OrganizationDetails),
    dialogContentStyles: 'max-w-4xl'
  }
]
