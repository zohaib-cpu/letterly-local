import React, { useState } from 'react'
import { format } from 'date-fns'
import { Loader2 } from 'lucide-react'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/utils/cn'
import { AssignmentDto } from '@/services/LetterlyApi'
import { useUpdateAssignmentField } from './useUpdateAssignmentField'

interface InlineEditableDateProps {
  assignment: AssignmentDto
  value: string | null | undefined
}

export const InlineEditableDate: React.FC<InlineEditableDateProps> = ({ assignment, value }) => {
  const [open, setOpen] = useState(false)
  const { updateField, isPending } = useUpdateAssignmentField()
  const [isUpdating, setIsUpdating] = useState(false)

  const handleDateSelect = async (date: Date | undefined) => {
    if (!date) {
      setOpen(false)
      return
    }

    setOpen(false)

    // Convert date to ISO string with end of day time
    const dateWithTime = new Date(date)
    dateWithTime.setHours(23, 59, 59, 999)
    const isoString = dateWithTime.toISOString()

    // Save immediately when date is selected
    setIsUpdating(true)
    try {
      await updateField({
        assignment,
        field: 'dueDate',
        value: isoString
      })
    } catch (error) {
      // Error is handled by the hook with rollback
    } finally {
      setIsUpdating(false)
    }
  }

  const displayValue = value ? format(new Date(value), 'MM/dd/yyyy') : 'No due date'
  const dateValue = value ? new Date(value) : undefined

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div
          className={cn(
            'flex items-center cursor-pointer hover:bg-gray-50 rounded px-2 py-1 transition-colors',
            (isUpdating || isPending) && 'opacity-50 cursor-not-allowed'
          )}
        >
          {isUpdating || isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground mr-2" />
              <span className="text-sm text-muted-foreground">{displayValue}</span>
            </>
          ) : (
            <span className="text-sm">{displayValue}</span>
          )}
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={dateValue}
          onSelect={handleDateSelect}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}
