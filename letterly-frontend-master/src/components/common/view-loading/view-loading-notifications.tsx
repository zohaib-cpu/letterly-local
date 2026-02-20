import { Skeleton } from '@/components/ui/skeleton'

export const ViewLoadingNotification = () => {
  return (
    <div className="flex items-start gap-4 mb-4 bg-white p-4 rounded-lg shadow-sm">
      <Skeleton className="h-5 w-5 rounded-full" />
      <div className="flex-grow">
        <Skeleton className="h-4 w-3/4 mb-2" />
        <Skeleton className="h-3 w-1/4" />
      </div>
      <div className="flex items-center gap-2">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-14" />
      </div>
    </div>
  )
}

export const ViewLoadingNotifications = ({ count = 3 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <ViewLoadingNotification key={index} />
      ))}
    </>
  )
}
