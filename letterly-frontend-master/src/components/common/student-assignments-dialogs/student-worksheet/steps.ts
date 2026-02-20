import StepIntroduction from './partials/step-introduction'
import { DialogStep } from '@/components/common/form/dialog-form/dialog-form'
import StepTask from './partials/step-task'
import React from 'react'

const WORKSHEET_STYLES = '!w-screen !h-screen !max-w-none !max-h-screen !left-0 !top-0 !translate-x-0 !translate-y-0 !rounded-none'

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
