import StepIntroduction from '@/components/common/student-assignments-dialogs/student-video/partials/step-introduction'
import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import StepTask from '@/components/common/student-assignments-dialogs/student-video/partials/step-task'
import { StepVideoFeedbackView } from '@/components/common/student-assignments-dialogs/student-video/partials/step-video-feedback-view'
import React from 'react'

const VIDEO_STYLES = '!w-screen !h-screen !max-w-none !max-h-screen !left-0 !top-0 !translate-x-0 !translate-y-0 !rounded-none'

export const VIDEO_STEPS: DialogStep[] = [
  {
    content: React.createElement(StepIntroduction),
    dialogContentStyles: VIDEO_STYLES
  },
  {
    content: React.createElement(StepTask),
    dialogContentStyles: VIDEO_STYLES
  },
  {
    content: React.createElement(StepVideoFeedbackView),
    dialogContentStyles: VIDEO_STYLES
  }
]
