import { CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useFiltersRefactorLayout } from './filters-layout-provider'

interface FiltersTriggerProps {
  className?: string
}

export function FiltersCalendarTrigger({ className }: FiltersTriggerProps) {
  const { isCalendarOpen, toggleCalendar } = useFiltersRefactorLayout()

  return (
    <Button
      variant="outlined"
      onClick={toggleCalendar}
      className={`${isCalendarOpen ? 'border-primary' : ''} ${className}`}
    >
      {isCalendarOpen ? 'Hide Calendar' : 'Show Calendar'}
      <CalendarIcon className="ml-2 h-4 w-4" />
    </Button>
  )
}
