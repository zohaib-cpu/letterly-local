import { DialogStep } from '../form/dialog-form/dialog-form'
import React from 'react'
import { FormLesson } from './partials/form-lesson'
import { LessonDialogProps } from './types'
import { DetailsLesson } from '@/components/common/admin-lesson-dialog/partials/details-lesson'

export const LESSON_STEPS = (props: LessonDialogProps): DialogStep[] => [
  {
    content: React.createElement(FormLesson, props),
    dialogContentStyles: 'max-w-4xl'
  }
]

export const LESSON_DETAILS_STEPS: DialogStep[] = [
  {
    content: React.createElement(DetailsLesson),
    dialogContentStyles: 'max-w-4xl'
  }
]
