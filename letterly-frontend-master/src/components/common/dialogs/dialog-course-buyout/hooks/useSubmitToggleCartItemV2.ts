import { UseFormSetValue, UseFormTrigger } from 'react-hook-form'
import { useCreateShoppingCartItemV2 } from '@/services/mutation/useCreateShoppingCartItemV2'
import { CourseBuyoutFormData, CoursesModelData } from '../types'
import { useCallback, useEffect, useRef } from 'react'
import { useDebouncedCallback } from '@/hooks/useDebouncesCallback'
import { CreateUserCourseDto } from '@/services/LetterlyApi'
import { API_CLASS_COURSE_TYPE } from '@/data/class-course-type'
import { useSubmitTogglePromoCode } from '@/components/common/dialogs/dialog-course-buyout/hooks/useSubmitTogglePromoCode'
import { useIsPromoCodeApplied } from '@/components/common/dialogs/dialog-course-buyout/hooks/useIsPromoCodeApplied'
import { FORM_FIELD } from '@/components/common/dialogs/dialog-course-buyout/consts'

export const useSubmitToggleCartItemV2 = (
  organization: string,
  setValue: UseFormSetValue<CourseBuyoutFormData>,
  coursesData: CoursesModelData[],
  trigger: UseFormTrigger<CourseBuyoutFormData>,
  parentHeaders?: { 'x-parent-student-id': string } | { 'x-parent-student-id'?: undefined }
) => {
  const handleSubmitPromoCode = useSubmitTogglePromoCode(true)
  const { promoCodeInParam } = useIsPromoCodeApplied()
  const isPromoCodeInParam = Boolean(promoCodeInParam)

  const createShoppingCartItem = useCreateShoppingCartItemV2()
  const selectedItemsRef = useRef<Map<number, CreateUserCourseDto>>(new Map())
  const shouldSubmitRef = useRef<boolean>(false)

  const submitItemsToCart = useDebouncedCallback(async () => {
    if (!shouldSubmitRef.current) return

    const userCourses = Array.from(selectedItemsRef.current.values())

    try {
      await trigger(FORM_FIELD.COURSES)
      await createShoppingCartItem.mutateAsync([
        organization,
        {
          userCourses
        },
        { headers: parentHeaders }
      ])

      if (isPromoCodeInParam) {
        await handleSubmitPromoCode('apply')
      }
    } catch (error) {
      console.error('Failed to update cart:', error)
    } finally {
      shouldSubmitRef.current = false
    }
  }, 1000)

  useEffect(() => {
    const initialSelectedItems = new Map<number, CreateUserCourseDto>()

    coursesData.forEach((course) => {
      if (course.selected && !course.paid) {
        const selectedClassIds = course.classCourses
          ?.filter((classItem) => classItem.selected)
          .map((classItem) => classItem.class.id)

        initialSelectedItems.set(course.id, {
          courseId: course.id,
          classIds: selectedClassIds?.length ? selectedClassIds : []
        })
      }
    })

    selectedItemsRef.current = initialSelectedItems
  }, [coursesData])

  const handleSubmit = useCallback(
    async (checked: boolean, courseId: number, path: string, classIds?: number[]) => {
      const isClassCourse = path.includes('classCourses')
      const course = coursesData.find((c) => c.id === courseId)

      if (!course) return

      shouldSubmitRef.current = true

      if (isClassCourse) {
        const parentPath = path.split('.classCourses')[0]
        const isSelectOne = course.classSelector === API_CLASS_COURSE_TYPE.SELECT_ONE

        if (checked) {
          setValue(createFormPath(`${parentPath}.selected`), true)

          if (isSelectOne) {
            course.classCourses?.forEach((classCourse, index) => {
              if (classCourse.class && classCourse.class.id !== classIds?.[0]) {
                setValue(createFormPath(`${parentPath}.classCourses.${index}.selected`), false)
              }
            })

            selectedItemsRef.current.set(courseId, {
              courseId,
              classIds: classIds || []
            })
          } else {
            const currentItem = selectedItemsRef.current.get(courseId)
            const currentClassIds = currentItem?.classIds || []
            const newClassIds = classIds
              ? Array.from(new Set([...currentClassIds, ...classIds]))
              : currentClassIds

            selectedItemsRef.current.set(courseId, {
              courseId,
              classIds: newClassIds
            })
          }
        } else {
          const currentItem = selectedItemsRef.current.get(courseId)
          if (currentItem && classIds) {
            const updatedClassIds = currentItem.classIds.filter((id) => !classIds.includes(id))

            if (updatedClassIds.length === 0) {
              setValue(createFormPath(`${parentPath}.selected`), false)
              selectedItemsRef.current.delete(courseId)
            } else {
              selectedItemsRef.current.set(courseId, {
                courseId,
                classIds: updatedClassIds
              })
            }
          }
        }
      } else {
        setValue(createFormPath(`${path}.selected`), checked)

        if (checked) {
          selectedItemsRef.current.set(courseId, {
            courseId,
            classIds: classIds?.length ? classIds : []
          })
        } else {
          course.classCourses?.forEach((_, index) => {
            setValue(createFormPath(`${path}.classCourses.${index}.selected`), false)
          })
          selectedItemsRef.current.delete(courseId)
        }
      }

      submitItemsToCart()
    },
    [setValue, submitItemsToCart, coursesData]
  )

  return handleSubmit
}

type FormPath = `courses.${number}.selected` | `courses.${number}.classCourses.${number}.selected`

const createFormPath = (path: string): FormPath => {
  return path as FormPath
}
