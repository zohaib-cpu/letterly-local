import StepIntroduction from '@/components/common/student-assignments-dialogs/student-essay/partials/step-introduction'
import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import StepTask from '@/components/common/student-assignments-dialogs/student-essay/partials/step-task'
import React from 'react'

const ESSAY_STYLES = '!w-screen !h-screen !max-w-none !max-h-screen !left-0 !top-0 !translate-x-0 !translate-y-0 !rounded-none'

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
