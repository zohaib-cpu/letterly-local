import React from 'react'
import { Skeleton } from '../../ui/skeleton'
import { cn } from '@/utils/cn'

export const ViewLoadingFieldset = ({ className }: { className?: string }) => {
  return (
    <>
      <Skeleton className={cn('h-96 w-full', className)} />
    </>
  )
}
