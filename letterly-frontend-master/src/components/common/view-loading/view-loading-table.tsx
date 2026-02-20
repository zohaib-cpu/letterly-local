import { Skeleton } from 'components/ui/skeleton'
import React from 'react'

export const ViewLoadingTable: React.FC = () => {
  return (
    <div className="space-y-4 pt-8">
      {/* Loading skeleton matching student class page structure */}
      {/* Expandable class topic sections */}
      {[...Array(3)].map((_, i) => (
        <div key={i} className="border rounded-lg bg-white">
          {/* Class topic header */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Skeleton className="h-4 w-4" />
                <Skeleton className="h-5 w-48" />
              </div>
              <Skeleton className="h-4 w-64 ml-6 mt-1" />
            </div>
          </div>

          {/* Expanded assignments list */}
          <div className="border-t bg-gray-50 divide-y">
            {[...Array(2)].map((_, j) => (
              <div key={j} className="p-4 flex items-center gap-4">
                <Skeleton className="h-10 w-10 rounded" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                <Skeleton className="h-8 w-20" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
