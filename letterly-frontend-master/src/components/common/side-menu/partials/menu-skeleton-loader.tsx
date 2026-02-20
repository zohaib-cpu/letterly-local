import { Skeleton } from 'components/ui/skeleton'

// @Todo - zrobic generyczene skeletony bazujac na ilosci el w menu
export const MenuSkeletonLoader = () => {
  return (
    <>
      <Skeleton className="h-10 mb-4 bg-gray-300" />
      <Skeleton className="h-10 mb-4 bg-gray-300" />
      <Skeleton className="h-10 mb-4 bg-gray-300" />
      <Skeleton className="h-10 mb-4 bg-gray-300" />
      <Skeleton className="h-10 mb-4 bg-gray-300" />
    </>
  )
}
