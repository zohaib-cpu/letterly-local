import React from 'react'

import { BtnAction, Props } from './btn-action'
import { Trash2 } from 'lucide-react'

export function BtnRemove(props: Props) {
  return (
    <BtnAction {...props}>
      <Trash2 className="w-5 h-5 text-secondary-800 transition-colors cursor-pointer hover:text-primary" />
    </BtnAction>
  )
}
