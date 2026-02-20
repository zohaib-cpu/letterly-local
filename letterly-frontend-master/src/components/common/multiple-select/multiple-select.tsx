import React from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { ChevronDown } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { cn } from '@/utils/cn'

interface Option {
  id: number
  className: string
}

interface MultipleSelectProps {
  options: Option[]
  selectedIds: number[]
  onToggle: (id: number) => void
  isAllSelected: (ids: number[]) => boolean
  placeholder?: string
  className?: string
  disabled?: boolean
}

export const MultipleSelect: React.FC<MultipleSelectProps> = ({
  options = [],
  selectedIds = [],
  onToggle,
  isAllSelected,
  placeholder = 'Select...',
  className,
  disabled = false
}) => {
  const [isOpen, setIsOpen] = React.useState(false)

  const getSelectedCount = () => {
    if (!Array.isArray(selectedIds)) return 0
    return selectedIds.length
  }

  const getDisplayText = () => {
    const count = getSelectedCount()
    if (count === 0) return placeholder
    if (isAllSelected(selectedIds)) return 'All selected'
    return `Selected ${count} ${count === 1 ? 'item' : 'items'}`
  }

  const handleToggle = (id: number) => {
    if (disabled) return
    if (typeof onToggle !== 'function') return
    onToggle(id)
  }

  const checkIsSelected = (option: Option): boolean => {
    if (option.id === 0) {
      return isAllSelected(selectedIds)
    }
    return selectedIds.includes(option.id)
  }

  if (!Array.isArray(options) || options.length === 0) {
    return null
  }

  return (
    <Popover open={isOpen} onOpenChange={disabled ? undefined : setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outlined"
          className={cn('w-[180px] justify-between', className)}
          disabled={disabled}
        >
          {getDisplayText()}
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[180px] p-0">
        <div className="flex flex-col gap-1 p-2">
          {options.map((option) => {
            if (!option || typeof option.id === 'undefined') return null

            return (
              <div key={option.id} className="flex items-center space-x-2">
                <Checkbox
                  id={option.id.toString()}
                  checked={checkIsSelected(option)}
                  onCheckedChange={() => handleToggle(option.id)}
                  disabled={disabled}
                />
                <Label
                  htmlFor={option.id.toString()}
                  className={cn(
                    'text-xs leading-none text-gray-950',
                    'peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                    disabled && 'opacity-50'
                  )}
                >
                  {option.className}
                </Label>
              </div>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}
