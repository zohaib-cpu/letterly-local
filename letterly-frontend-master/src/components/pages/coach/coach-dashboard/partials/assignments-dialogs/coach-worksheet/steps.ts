import StepIntroduction from './partials/step-introduction'
import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import StepTask from './partials/step-task'
import React from 'react'

const WORKSHEET_STYLES = 'max-w-screen-2xl max-h-[100vh]'

export const WORKSHEET_STEPS: DialogStep[] = [
  {
    content: React.createElement(StepIntroduction),
    dialogContentStyles: WORKSHEET_STYLES
  },
  {
    content: React.createElement(StepTask),
    dialogContentStyles: WORKSHEET_STYLES
  }
]
