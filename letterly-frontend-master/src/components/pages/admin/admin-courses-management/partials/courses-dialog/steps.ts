import { DialogStep } from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { CourseDialogProps } from './types'
import { CourseDialog } from './partials/course-dialog'
import { CourseDetails } from './partials/course-details'

export const COURSE_STEPS = (props: CourseDialogProps): DialogStep[] => [
  {
    content: React.createElement(CourseDialog, props),
    dialogContentStyles: 'max-w-4xl'
  }
]

export const VIEW_COURSE_STEPS = (): DialogStep[] => [
  {
    content: React.createElement(CourseDetails),
    dialogContentStyles: 'max-w-4xl'
  }
]
