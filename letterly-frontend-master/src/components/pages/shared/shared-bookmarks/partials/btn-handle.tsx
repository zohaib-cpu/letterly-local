import React, { forwardRef } from 'react'

import { BtnAction, Props } from './btn-action'
import { GripVertical } from 'lucide-react'

export const BtnHandle = forwardRef<HTMLButtonElement, Props>((props, ref) => {
  return (
    <BtnAction ref={ref} data-cypress="draggable-handle" {...props}>
      <GripVertical className="w-5 h-5  text-secondary-800 cursor-move" />
    </BtnAction>
  )
})
