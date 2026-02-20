import { api } from 'services/api'
import { CoursesModelData } from '../../components/common/dialogs/dialog-course-buyout/types'
import { UserCourseDto } from '../LetterlyApi'

import { ApiModel } from './ApiModel'

export class CoursesModel extends ApiModel<typeof api.getCourses> {
  get rawData() {
    return this.resource.data.data as unknown as Omit<CoursesModelData[], 'selected'>
  }

  get meta() {
    return this.resource.data.meta
  }

  get totalPages() {
    if (this.meta.pageCount === 0) {
      return 1
    }

    return this.meta.pageCount
  }

  get totalRecords() {
    if (!this.meta.itemCount) {
      return 0
    }

    return this.meta.itemCount
  }

  get coursesSelectOptions() {
    if (!this.rawData) return []

    return this.rawData.map((course) => ({
      label: course.courseName,
      value: course.id,
      id: course.id
    }))
  }

  markSelectedItemsFromCart(
    shoppingCart?: UserCourseDto[]
  ): (CoursesModelData & { selected: boolean })[] {
    if (!shoppingCart) {
      return []
    }

    const getCartItem = (courseId: number) => {
      return shoppingCart.find((item) => item.course.id === courseId)
    }

    const isInCart = (courseId: number): boolean => {
      return shoppingCart.some((item) => item.course.id === courseId)
    }

    const isClassCourseInCart = (courseId: number): boolean =>
      shoppingCart.some((el) => el.classIds?.includes(courseId) ?? false)

    const addSelectedFlag = (
      courses: Omit<CoursesModelData[], 'selected'>
    ): (CoursesModelData & { selected: boolean })[] => {
      return courses?.map((course) => {
        const cartItem = getCartItem(course.id)

        return {
          courseName: course.courseName,
          classSelector: course.classSelector,
          id: course.id,
          order: course.order,
          costUSD: course.costUSD,
          subCourses: course.subCourses,
          // costChargedUsd is cart cost / costUSD is all courses cost - implemented like that due to promo code
          cartCostUSD: cartItem?.costChargedUSD ?? course.costUSD,
          promoCode: cartItem?.promoCode,
          paid: cartItem ? cartItem.paid : false,
          selected: isInCart(course.id),
          classCourses: course.classCourses.map((classCourse) => {
            return {
              ...classCourse,
              selected: isClassCourseInCart(classCourse.class?.id)
            }
          })
        }
      })
    }

    return addSelectedFlag(this.rawData)
  }
}
