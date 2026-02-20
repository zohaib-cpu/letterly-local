import React from 'react'
import { Calendar as CalendarIcon } from 'lucide-react'
import { format } from 'date-fns'
import { cn } from '@/utils/cn'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

type FlexibleDateRange = {
  from?: Date | undefined
  to?: Date | undefined
}

type DateRangePickerProps = {
  className?: string
  onChange: (date: FlexibleDateRange | undefined) => void
  value: FlexibleDateRange | undefined
}

export function DateRangePicker({ className, onChange, value }: DateRangePickerProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date-from"
            variant={'outlined'}
            className={cn(
              'w-[140px] justify-between gap-2 text-left font-normal',
              !value?.from && 'text-muted-foreground'
            )}
          >
            {value?.from ? format(value.from, 'LLL dd, y') : <span>From</span>}
            <CalendarIcon className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={value?.from}
            onSelect={(newDate) => onChange({ ...value, from: newDate || undefined })}
            initialFocus
          />
        </PopoverContent>
      </Popover>

      <span>—</span>

      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date-to"
            variant={'outlined'}
            className={cn(
              'w-[140px] justify-between gap-2 text-left font-normal',
              !value?.to && 'text-muted-foreground'
            )}
          >
            {value?.to ? format(value.to, 'LLL dd, y') : <span>To</span>}
            <CalendarIcon className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={value?.to}
            onSelect={(newDate) => onChange({ ...value, to: newDate || undefined })}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default DateRangePicker
