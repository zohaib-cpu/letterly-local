import { CalendarIcon } from 'lucide-react'
import React from 'react'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Separator } from 'components/ui/separator'

interface DateRangePickerProps {
  onChange: (range: { from: Date | undefined; to: Date | undefined }) => void
}

export default function DateRangePicker({ onChange }: DateRangePickerProps) {
  const [date, setDate] = React.useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined
  })

  return (
    <div className="flex flex-row gap-3 items-center">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outlined" className="w-28">
            {date.from ? date.from.toLocaleDateString() : <span>From</span>}
            <CalendarIcon className="ml-2 h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date.from}
            onSelect={(newDate) => {
              const newRange = { ...date, from: newDate }
              setDate(newRange)
              onChange(newRange)
            }}
            initialFocus
          />
        </PopoverContent>
      </Popover>
      <Separator className="w-2 bg-gray-700" />
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outlined" className="w-28">
            {date.to ? date.to.toLocaleDateString() : <span>To</span>}
            <CalendarIcon className="ml-2 h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date.to}
            onSelect={(newDate) => {
              const newRange = { ...date, to: newDate }
              setDate(newRange)
              onChange(newRange)
            }}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
