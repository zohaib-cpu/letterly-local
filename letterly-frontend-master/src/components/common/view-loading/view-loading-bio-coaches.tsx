'use client'

import { Skeleton } from '@/components/ui/skeleton'

export const ViewLoadingBioCoaches = () => {
  return (
    <div className="space-y-6 px-1">
      {[1, 2, 3].map((item) => (
        <div key={item} className="bg-white rounded-lg shadow-md overflow-hidden p-6">
          <div className="flex flex-col space-y-6">
            <div className="flex flex-col sm:flex-row items-start">
              {/* Left column - coach info and contact button */}
              <div className="w-full sm:w-[180px] sm:flex-shrink-0 sm:mr-6">
                <div className="flex flex-col items-center">
                  {/* Avatar */}
                  <Skeleton className="h-32 w-32 rounded-full" />

                  {/* Name */}
                  <Skeleton className="h-5 w-32 mt-4" />

                  {/* Title/Role */}
                  <Skeleton className="h-4 w-24 mt-2" />

                  {/* Contact button */}
                  <Skeleton className="h-10 w-32 mt-6 rounded-md" />
                </div>
              </div>

              {/* Right column - relationship details */}
              <div className="flex-1 mt-4 sm:mt-0">
                {/* Relationship type */}
                <Skeleton className="h-6 w-24 rounded-md mb-4" />

                {/* Classes section */}
                <div className="mb-4">
                  <Skeleton className="h-4 w-16 mb-2" />
                  <Skeleton className="h-3 w-48 ml-2 mb-1" />
                  <Skeleton className="h-3 w-40 ml-2 mb-1" />
                </div>

                {/* Lessons section */}
                <div>
                  <Skeleton className="h-4 w-16 mb-2" />
                  <Skeleton className="h-3 w-56 ml-2 mb-1" />
                  <Skeleton className="h-3 w-52 ml-2" />
                </div>
              </div>
            </div>

            {/* Bio section */}
            <div className="w-full border-t pt-4">
              <Skeleton className="h-4 w-20 mb-3" />
              <Skeleton className="h-3 w-full mb-2" />
              <Skeleton className="h-3 w-full mb-2" />
              <Skeleton className="h-3 w-full mb-2" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>
        </div>
      ))}

      {/* Pagination skeleton */}
      <div className="mt-6 flex justify-center">
        <div className="flex items-center space-x-2">
          <Skeleton className="h-8 w-8 rounded" />
          <Skeleton className="h-8 w-8 rounded" />
          <Skeleton className="h-8 w-8 rounded" />
          <Skeleton className="h-8 w-8 rounded" />
        </div>
      </div>
    </div>
  )
}
