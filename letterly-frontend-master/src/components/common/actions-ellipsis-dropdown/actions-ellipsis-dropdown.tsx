import React, { PropsWithChildren } from 'react'
import { EllipsisVertical } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '../../ui/dropdown-menu'
import { cn } from '@/utils/cn'

interface ActionsEllipsisDropdownProps extends PropsWithChildren {
  contentClassName?: string
  triggerClassName?: string
}

export const ActionsEllipsisDropdown: React.FC<ActionsEllipsisDropdownProps> = ({
  contentClassName,
  triggerClassName,
  children
}) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className={cn('p-1 hover:bg-gray-100 rounded', triggerClassName)}>
          <EllipsisVertical />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className={cn(
          'w-full max-w-[170px] text-base max-h-[300px] overflow-scroll',
          contentClassName
        )}
      >
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
