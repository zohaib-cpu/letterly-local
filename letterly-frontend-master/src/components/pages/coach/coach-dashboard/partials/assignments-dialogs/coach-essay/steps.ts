import StepIntroduction from './partials/step-introduction'
import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import StepTask from './partials/step-task'
import React from 'react'

const ESSAY_STYLES = 'max-w-screen-2xl max-h-[100dvh] min-h-[100dvh]'

export const ESSAY_STEPS: DialogStep[] = [
  {
    content: React.createElement(StepIntroduction),
    dialogContentStyles: ESSAY_STYLES
  },
  {
    content: React.createElement(StepTask),
    dialogContentStyles: ESSAY_STYLES
  }
]
