import React from 'react'
import { ViewLoadingClassBox } from './view-loading-class-box'
import { cn } from '@/utils/cn'

type Size = 'medium' | 'large'

interface ViewLoadingClassesProps {
  itemsCount: number
  size?: Size
  className?: string
}

export const ViewLoadingStudentBox: React.FC<ViewLoadingClassesProps> = ({
  itemsCount,
  size = 'large',
  className
}) => {
  return (
    <div className="space-y-8">
      <div className={cn('grid grid-cols-2 md:grid-cols-4 gap-4', className)}>
        {[...Array(itemsCount)].map((_, i) => (
          <ViewLoadingClassBox key={i} size={size} />
        ))}
      </div>
    </div>
  )
}
