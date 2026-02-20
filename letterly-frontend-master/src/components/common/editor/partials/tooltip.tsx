import React, { useEffect } from 'react'
import { useFloating, autoUpdate, offset, shift, flip } from '@floating-ui/react'
import { TooltipData } from '../types'

interface TooltipProps {
  data: TooltipData | null
}

export const Tooltip: React.FC<TooltipProps> = ({ data }) => {
  const { x, y, strategy, refs, update } = useFloating({
    placement: 'top',
    middleware: [offset(10), flip(), shift()],
    whileElementsMounted: autoUpdate
  })

  useEffect(() => {
    if (data && data.domRef) {
      refs.setReference(data.domRef)
      update()
    }
  }, [data, refs, update])

  if (!data || x == null || y == null) return null

  return (
    <div
      ref={refs.setFloating}
      className="w-max max-w-[90dvw] lg:max-w-[50dvw] bg-secondary-950 text-white p-2 rounded text-sm flex flex-col z-50"
      style={{
        position: strategy,
        top: y,
        left: x
      }}
    >
      <span className="text-xs text-gray-500">Comment</span>
      <span>{data.text}</span>
    </div>
  )
}
