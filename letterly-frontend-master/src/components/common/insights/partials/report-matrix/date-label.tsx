import { format } from 'date-fns'
import { cn } from '@/utils/cn'

interface DateLabelProps {
  date: Date
  isActive: boolean
  isMultiDayView?: boolean
  rangeEndDate?: Date
}

const formatDate = (date: Date) => {
  return format(date, 'MMM d, yyyy')
}

export const DateLabel: React.FC<DateLabelProps> = ({
  date,
  isActive,
  isMultiDayView,
  rangeEndDate
}) => {
  return (
    <div className="relative min-w-16">
      <span
        className={cn('text-gray-600 text-sm', {
          'text-primary': isActive
        })}
      >
        {isMultiDayView && rangeEndDate
          ? `${formatDate(date)} - ${formatDate(rangeEndDate)}`
          : formatDate(date)}
      </span>
    </div>
  )
}
