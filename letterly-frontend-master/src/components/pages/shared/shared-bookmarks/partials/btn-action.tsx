import React, { forwardRef } from 'react'

import { cn } from 'utils/cn'

export interface Props extends React.HTMLAttributes<HTMLButtonElement> {
  className?: string
}

export const BtnAction = forwardRef<HTMLButtonElement, Props>(({ className, ...props }, ref) => {
  return <button ref={ref} {...props} className={cn(className)} tabIndex={0} />
})
