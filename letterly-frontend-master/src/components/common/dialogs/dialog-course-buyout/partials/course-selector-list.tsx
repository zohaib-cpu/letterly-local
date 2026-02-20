import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useFieldArray, useFormContext, useWatch } from 'react-hook-form'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { useParentStudentId } from '../../../../../hooks/useParentStudentId'
import { Separator } from '../../../../ui/separator'
import { FormCheckbox } from '../../../form/components/form-checkbox'
import { FORM_FIELD } from '../consts'
import { CourseBuyoutFormData, CoursesModelData } from '../types'
import { calculateSelectedCoursesTotal } from '../utils'
import { InputPromoCode } from './input-promo-code'
import { useSubmitToggleCartItemV2 } from '@/components/common/dialogs/dialog-course-buyout/hooks/useSubmitToggleCartItemV2'
import { ClassCourseDto } from '@/services/LetterlyApi'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { API_CLASS_COURSE_TYPE } from '@/data/class-course-type'
import { FormRootError } from '@/components/common/form/components/form-root-error'
import ErrorMessage from '@/components/common/form/components/error-message'

const CoursePrice: React.FC<{
  paid: boolean
  costUSD: number
  cartCostUSD?: number
  promoCode?: { promoCode: string }
}> = ({ paid, costUSD, cartCostUSD, promoCode }) => {
  if (paid) return <span className="font-semibold">Already paid</span>

  return (
    <span className="font-semibold ">
      <span className={`${promoCode?.promoCode ? 'line-through' : ''}`}>${costUSD}</span>
      {promoCode && <span className="ml-1">${cartCostUSD}</span>}
    </span>
  )
}

const ClassCourseItem: React.FC<{
  classCourse: ClassCourseDto['class']
  paid: boolean
  path: string
  courseId: number
  parentClassSelector: number
  currentIndex: number
  allClassCourses: { selected?: boolean }[]
  handleCheckedChange: (
    checked: boolean,
    courseId: number,
    path: string,
    classIds?: number[]
  ) => void
  onParentAccordionChange: (isOpen: boolean) => void
}> = ({
  classCourse,
  paid,
  path,
  courseId,
  currentIndex,
  handleCheckedChange,
  onParentAccordionChange,
  parentClassSelector,
  allClassCourses
}) => {
  const handleChange = useCallback(
    (checked: boolean) => {
      handleCheckedChange(checked, courseId, path, [classCourse.id])

      if (!checked) {
        if (parentClassSelector === API_CLASS_COURSE_TYPE.SELECT_ONE_OR_MORE) {
          const remainingSelected = allClassCourses.filter(
            (course, index) => course.selected && index !== currentIndex
          ).length
          if (remainingSelected === 0) onParentAccordionChange(false)
        } else {
          onParentAccordionChange(false)
        }
      }
    },
    [
      allClassCourses,
      classCourse.id,
      courseId,
      currentIndex,
      handleCheckedChange,
      onParentAccordionChange,
      parentClassSelector,
      path
    ]
  )

  return (
    <div className="space-y-2 ml-5">
      <FormCheckbox
        name={`${path}.selected`}
        disabled={paid}
        onCheckedChange={handleChange}
        label={
          <div className="flex justify-between w-full">
            <span className={`${paid ? 'text-gray-400' : ''}`}>{classCourse?.className}</span>
          </div>
        }
        wrapperClass="flex items-center gap-2 flex-row-reverse justify-end"
      />
    </div>
  )
}

const CourseItem: React.FC<{
  course: CoursesModelData
  path: string
  courseId: number
  level: number
  handleCheckedChange: (
    checked: boolean,
    courseId: number,
    path: string,
    classIds?: number[]
  ) => void
}> = ({ course, path, level, courseId, handleCheckedChange }) => {
  const [isOpen, setIsOpen] = useState<string | undefined>(course.selected ? path : undefined)

  const isExpandable = useMemo(
    () =>
      [API_CLASS_COURSE_TYPE.SELECT_ONE, API_CLASS_COURSE_TYPE.SELECT_ONE_OR_MORE].includes(
        course.classSelector
      ) && course.classCourses?.length > 0,
    [course.classSelector, course.classCourses?.length]
  )

  const handleCheckboxChange = useCallback(
    (checked: boolean) => {
      handleCheckedChange(checked, courseId, path)
      setIsOpen(checked ? path : undefined)
    },
    [courseId, handleCheckedChange, path]
  )

  const handleAccordionChange = useCallback(
    (isOpen: boolean) => {
      setIsOpen(isOpen ? path : undefined)
    },
    [path]
  )

  const courseContent = (
    <div className="flex justify-between w-full">
      <span className={`${course.paid ? 'text-gray-400' : ''}`}>{course.courseName}</span>
      <CoursePrice
        paid={course.paid}
        costUSD={course.costUSD}
        cartCostUSD={course.cartCostUSD}
        promoCode={course.promoCode}
      />
    </div>
  )

  if (!isExpandable) {
    return (
      <div className="space-y-2" style={{ marginLeft: level === 0 ? 0 : 20 }}>
        <FormCheckbox
          name={`${path}.selected`}
          disabled={course.paid}
          onCheckedChange={handleCheckboxChange}
          label={courseContent}
          wrapperClass="flex items-center gap-2 flex-row-reverse justify-end"
        />
      </div>
    )
  }

  return (
    <div className="space-y-2" style={{ marginLeft: level === 0 ? 0 : 20 }}>
      <Accordion
        type="single"
        collapsible
        className="w-full"
        value={isOpen}
        onValueChange={setIsOpen}
      >
        <AccordionItem value={path}>
          <AccordionTrigger className="p-0 cursor-default" hideIcon>
            <div
              className="flex items-center gap-2 p-0 w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <FormCheckbox
                name={`${path}.selected`}
                disabled={course.paid}
                onCheckedChange={handleCheckboxChange}
                label={courseContent}
                wrapperClass="flex-1 flex items-center gap-2 flex-row-reverse justify-end"
              />
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-2">
              {course.classCourses?.map((classCourse, index) => {
                if (!classCourse.class) return null
                return (
                  <ClassCourseItem
                    key={classCourse.id}
                    path={`${path}.classCourses.${index}`}
                    classCourse={classCourse.class}
                    courseId={courseId}
                    currentIndex={index}
                    handleCheckedChange={handleCheckedChange}
                    paid={course.paid}
                    onParentAccordionChange={handleAccordionChange}
                    parentClassSelector={course.classSelector}
                    allClassCourses={course.classCourses}
                  />
                )
              })}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

const OrderSummary: React.FC<{
  totalAmount: number
  errorMessage?: string
}> = ({ totalAmount, errorMessage }) => (
  <>
    <Separator />
    <InputPromoCode />

    {errorMessage && (
      // @Todo Create mechanism for global root form elements
      <div className="mt-2">
        <ErrorMessage>{errorMessage}</ErrorMessage>
      </div>
    )}
    <FormRootError />
    <div className="flex justify-between items-center">
      <span className="font-semibold">Order total:</span>
      <span className="font-semibold text-xl">${totalAmount}</span>
    </div>
  </>
)

export const CourseSelectorList: React.FC = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentStudentId()
  const {
    control,
    setValue,
    trigger,
    formState: { errors }
  } = useFormContext<CourseBuyoutFormData>()

  const { fields } = useFieldArray({
    control,
    name: FORM_FIELD.COURSES,
    keyName: 'key'
  })

  const watchedCourses = useWatch({
    control,
    name: FORM_FIELD.COURSES
  })

  const totalAmount = useMemo(() => {
    if (!watchedCourses) return 0
    return calculateSelectedCoursesTotal(watchedCourses)
  }, [watchedCourses])

  useEffect(() => {
    setValue(FORM_FIELD.TOTAL_COST, totalAmount)
  }, [totalAmount, setValue])

  const handleCheckedChange = useSubmitToggleCartItemV2(
    organization,
    setValue,
    watchedCourses,
    trigger,
    parentHeaders
  )

  return (
    <>
      <div className="space-y-4">
        {fields.map((field, index) => (
          <CourseItem
            key={field.key}
            courseId={field.id}
            course={field as CoursesModelData}
            path={`courses.${index}`}
            level={0}
            handleCheckedChange={handleCheckedChange}
          />
        ))}
      </div>
      <OrderSummary totalAmount={totalAmount} errorMessage={errors.courses?.root?.message} />
    </>
  )
}
