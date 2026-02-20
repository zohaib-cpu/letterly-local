import React from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { cva, type VariantProps } from 'class-variance-authority'

const boxVariants = cva('border rounded-lg p-4 space-y-2', {
  variants: {
    size: {
      medium: '',
      large: ''
    }
  },
  defaultVariants: {
    size: 'large'
  }
})

const skeletonVariants = cva('w-full', {
  variants: {
    size: {
      medium: 'h-7',
      large: 'h-40'
    }
  }
})

const textSkeletonVariants = cva('h-2', {
  variants: {
    size: {
      medium: '',
      large: ''
    },
    width: {
      short: '',
      long: ''
    }
  },
  compoundVariants: [
    { size: 'medium', width: 'long', class: 'w-1/2' },
    { size: 'medium', width: 'short', class: 'w-1/4' },
    { size: 'large', width: 'long', class: 'w-3/4' },
    { size: 'large', width: 'short', class: 'w-1/2' }
  ]
})

interface ViewLoadingClassBoxProps extends VariantProps<typeof boxVariants> {}

export const ViewLoadingClassBox: React.FC<ViewLoadingClassBoxProps> = ({ size }) => {
  return (
    <div className={boxVariants({ size })}>
      <Skeleton className={skeletonVariants({ size })} />
      <Skeleton className={textSkeletonVariants({ size, width: 'long' })} />
      <Skeleton className={textSkeletonVariants({ size, width: 'short' })} />
    </div>
  )
}
