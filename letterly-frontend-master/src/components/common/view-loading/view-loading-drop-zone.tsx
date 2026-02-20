import { Skeleton } from '@/components/ui/skeleton'

export const ViewLoadingDropZone = () => {
  return (
    <div className="border-2 border-dashed border-gray-200 rounded-md p-8 text-center flex flex-col items-center justify-center space-y-4">
      <Skeleton className="w-12 h-12 rounded-full" />
      <Skeleton className="h-7 w-64" />
      <Skeleton className="h-5 w-8" />
      <Skeleton className="h-5 w-24" />
    </div>
  )
}
