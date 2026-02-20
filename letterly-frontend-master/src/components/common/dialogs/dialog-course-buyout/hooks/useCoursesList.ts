import { useOrganization } from '../../../../../hooks/useOrganization'
import { useParentStudentId } from '../../../../../hooks/useParentStudentId'
import { useCourses } from '../../../../../services/query/useAllCourses'
import { useShoppingCart } from '../../../../../services/query/useShoppingCart'
import { COURSES_TAKE } from '../consts'

export const useCoursesList = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentStudentId()

  const {
    data: coursesData,
    isPending: isCoursesPending,
    isFetching: isCoursesFetching,
    isError: isCoursesError,
    error: coursesError
  } = useCourses([organization, { take: COURSES_TAKE, programId: [] }], {
    refetchOnMount: true
  })
  const {
    data: shoppingCartData,
    isPending: isShoppingCartPending,
    isFetching: isShoppingCartFetching,
    isError: isShoppingCartError,
    error: shoppingCartError
  } = useShoppingCart([organization, { take: COURSES_TAKE }, { headers: parentHeaders }], {
    refetchOnMount: true
  })

  const isPending =
    isCoursesPending || isShoppingCartPending || isCoursesFetching || isShoppingCartFetching
  const isError = isCoursesError || isShoppingCartError
  const error = coursesError || shoppingCartError

  const data = coursesData?.markSelectedItemsFromCart(shoppingCartData?.rawData)

  return {
    isPending,
    isError,
    error,
    data
  }
}
