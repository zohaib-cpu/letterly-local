import React from 'react'
import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import StepVideoMultiRound from './partials/step-video-multi-round'
import StepVideoTask from './partials/step-video-task'

const VIDEO_STYLES = 'max-w-screen-2xl max-h-[100dvh] min-h-[100dvh]'

export const VIDEO_STEPS: DialogStep[] = [
  {
    content: React.createElement(StepVideoTask),
    dialogContentStyles: VIDEO_STYLES
  }
]
