import StepIntroduction from './partials/step-introduction'
import { DialogStep } from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'

export const LESSON_STEPS: DialogStep[] = [
  {
    content: React.createElement(StepIntroduction),
    dialogContentStyles: 'max-w-4xl'
  }
]
