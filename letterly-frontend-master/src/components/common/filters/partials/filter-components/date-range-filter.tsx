import { BaseFilterProps, FilterDateRange } from '@/components/common/filters/types'
import React from 'react'
import { Label } from '@/components/ui/label'
import { cn } from '@/utils/cn'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { format, setHours, setMinutes, setSeconds } from 'date-fns'
import { Calendar as CalendarIcon } from 'lucide-react'
import { Calendar } from '@/components/ui/calendar'

export const DateRangeFilter: React.FC<BaseFilterProps> = ({
  filter,
  pendingFilters,
  setPendingFilters,
  className
}) => {
  const handleDateRangeChange = (range: FilterDateRange | undefined) => {
    setPendingFilters((prev) => {
      const newFilters = { ...prev }
      if (range?.from) {
        newFilters[`${filter.id}From`] = range.from
      } else {
        delete newFilters[`${filter.id}From`]
      }
      if (range?.to) {
        newFilters[`${filter.id}To`] = range.to
      } else {
        delete newFilters[`${filter.id}To`]
      }
      return newFilters
    })
  }

  return (
    <div className={className}>
      <Label className="text-sm font-semibold">{filter.label}</Label>
      <DateRangePicker
        value={{
          from: pendingFilters[`${filter.id}From`],
          to: pendingFilters[`${filter.id}To`]
        }}
        onChange={(range) => handleDateRangeChange(range)}
      />
    </div>
  )
}

type DateRangePickerProps = {
  className?: string
  onChange: (date: FilterDateRange | undefined) => void
  value: FilterDateRange | undefined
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
            onSelect={(newDate) => {
              return onChange({ ...value, from: newDate || undefined })
            }}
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
            onSelect={(newDate) => {
              if (newDate) {
                const endOfDay = setSeconds(setMinutes(setHours(newDate, 23), 59), 59)

                return onChange({ ...value, to: endOfDay })
              } else {
                return onChange({ ...value, to: undefined })
              }
            }}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
