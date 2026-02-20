import { Skeleton } from '@/components/ui/skeleton'

export const ViewLoadingAssignmentIntroductionDialog = () => {
  return (
    <div className="space-y-6">
      {/* Assignment header */}
      <div className="flex flex-wrap justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-64" /> {/* Lesson title */}
          <div className="flex gap-6">
            <Skeleton className="h-5 w-40" /> {/* Assignment type */}
            <Skeleton className="h-5 w-40" /> {/* Progress */}
            <Skeleton className="h-5 w-40" /> {/* Rounds */}
          </div>
        </div>
      </div>

      {/* Dates section */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="space-y-1">
          <Skeleton className="h-5 w-32" /> {/* Creation date label */}
          <Skeleton className="h-5 w-28" /> {/* Date */}
          <Skeleton className="h-5 w-20" /> {/* Time */}
        </div>
        <div className="space-y-1">
          <Skeleton className="h-5 w-32" /> {/* Assignment date label */}
          <Skeleton className="h-5 w-28" /> {/* Date */}
          <Skeleton className="h-5 w-20" /> {/* Time */}
        </div>
        <div className="space-y-1">
          <Skeleton className="h-5 w-32" /> {/* Due date label */}
          <Skeleton className="h-5 w-28" /> {/* Date */}
          <Skeleton className="h-5 w-20" /> {/* Time */}
        </div>
        <div className="space-y-1">
          <Skeleton className="h-5 w-32" /> {/* Feedback date label */}
          <Skeleton className="h-5 w-28" /> {/* Date */}
          <Skeleton className="h-5 w-20" /> {/* Time */}
        </div>
        <div className="space-y-1">
          <Skeleton className="h-5 w-36" /> {/* Last submission date label */}
          <Skeleton className="h-5 w-28" /> {/* Date */}
          <Skeleton className="h-5 w-20" /> {/* Time */}
        </div>
      </div>

      {/* Instructions card */}
      <div className="border rounded-lg p-4">
        <Skeleton className="h-6 w-48 mb-4" /> {/* Instructions title */}
        <Skeleton className="h-28 w-full" /> {/* Instructions content */}
      </div>

      {/* Lesson materials */}
      <div className="border rounded-lg p-4">
        <Skeleton className="h-6 w-40 mb-4" /> {/* Materials title */}
        {/* First material item */}
        <div className="flex items-center justify-between py-4 border-b">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-gray-200 rounded" /> {/* File icon */}
            <Skeleton className="h-5 w-64" /> {/* Filename */}
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-6 w-16" /> {/* View button */}
            <Skeleton className="h-6 w-24" /> {/* Download button */}
          </div>
        </div>
        {/* Second material item */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-gray-200 rounded" /> {/* File icon */}
            <Skeleton className="h-5 w-32" /> {/* Filename */}
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-6 w-16" /> {/* View button */}
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end space-x-2 pt-4">
        <Skeleton className="h-10 w-20" /> {/* Cancel button */}
        <Skeleton className="h-10 w-24" /> {/* Begin button */}
      </div>
    </div>
  )
}
