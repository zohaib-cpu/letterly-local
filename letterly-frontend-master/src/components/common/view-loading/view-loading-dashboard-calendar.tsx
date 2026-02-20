import { Skeleton } from '@/components/ui/skeleton'

interface ViewLoadingDashboardCalendarProps {
  count: number
}

export const ViewLoadingDashboardCalendar: React.FC<ViewLoadingDashboardCalendarProps> = ({
  count
}) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="p-2 bg-white border rounded-lg h-32">
          <Skeleton className="h-4 w-12 mb-1" />
          <Skeleton className="h-3 w-14 mb-2" />
          <Skeleton className="h-6 w-full mb-1" />
          <Skeleton className="h-4 w-full" />
        </div>
      ))}
    </>
  )
}
