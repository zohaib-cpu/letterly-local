'use client'

import * as SeparatorPrimitive from '@radix-ui/react-separator'
import { cva, VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from 'utils/cn'

const separatorVariants = cva('shrink-0 mb-6 mt-6 bg-gray-200', {
  variants: {
    variant: {
      menu: 'nav-bottom-border m-0'
    },
    orientation: {
      horizontal: 'h-[1px] w-full',
      vertical: 'h-full w-[1px]'
    }
  },
  defaultVariants: {
    orientation: 'horizontal'
  }
})

// @ts-expect-error To be fixed
export interface SeparatorProps
  extends React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>,
    VariantProps<typeof separatorVariants> {}

const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  SeparatorProps
>(({ className, variant, orientation, decorative = true, ...props }, ref) => (
  <SeparatorPrimitive.Root
    ref={ref}
    decorative={decorative}
    orientation={orientation}
    className={cn(separatorVariants({ variant, orientation }), className)}
    {...props}
  />
))
Separator.displayName = SeparatorPrimitive.Root.displayName

export { Separator }
