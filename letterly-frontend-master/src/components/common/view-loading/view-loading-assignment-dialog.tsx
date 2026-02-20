import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { ViewLoadingTabs } from './view-loading-tabs'

export const ViewLoadingAssignmentDialog = () => {
  return (
    <div>
      <div className="flex flex-col md:flex-row md:space-x-6">
        <div className="flex-1 space-y-4">
          <ViewLoadingTabs />
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-24" />
            </div>
            <div className="space-y-1">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-24" />
            </div>
            <div className="space-y-1">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>

          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>

          <Card>
            <CardContent className="p-4">
              <Skeleton className="h-32 w-full" />
            </CardContent>
          </Card>
        </div>

        <div className="md:w-1/3 space-y-4">
          <Card className="h-full flex flex-col">
            <CardHeader>
              <ViewLoadingTabs />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-4 w-full" />
                ))}
              </div>
            </CardContent>
            <CardFooter className="mt-auto">
              <div className="flex justify-between items-center ml-auto">
                <div className="space-x-2">
                  <Button disabled>
                    <Skeleton className="h-4 w-16" />
                  </Button>
                  <Button disabled variant="outlined">
                    <Skeleton className="h-4 w-16" />
                  </Button>
                </div>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
