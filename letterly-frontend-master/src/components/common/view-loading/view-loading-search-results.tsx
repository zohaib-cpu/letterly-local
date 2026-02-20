import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

interface ViewLoadingSearchResultsProps {
  count: number
}

export const ViewLoadingSearchResults = ({ count }: ViewLoadingSearchResultsProps) => {
  return (
    <div className="w-full space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} className="w-full">
          <CardContent className="p-4 flex items-center space-x-4">
            <Skeleton className="h-8 w-8 rounded-full" />

            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-56" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
