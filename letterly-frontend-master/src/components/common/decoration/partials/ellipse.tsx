import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

const ellipseVariants = cva('absolute rounded-full bg-white opacity-10 pointer-events-none', {
  variants: {
    size: {
      medium: 'w-[138px] h-[138px]',
      large: 'w-80 h-80'
    }
  },
  defaultVariants: {
    size: 'medium'
  }
})

export interface EllipseDecorationProps extends VariantProps<typeof ellipseVariants> {
  className?: string
}

export const EllipseDecoration: React.FC<EllipseDecorationProps> = ({ size, className }) => {
  return <span className={ellipseVariants({ size, className })} />
}
