import React from 'react'
import { CoursesModelData } from '../types'

// const hasUnpaidSelectedSubCourse = (course: CoursesModelData): boolean => {
//   return (
//     course.subCourses?.some(
//       (subCourse) =>
//         (subCourse.selected && !subCourse.paid) || hasUnpaidSelectedSubCourse(subCourse)
//     ) || false
//   )
// }

export const OrderItem: React.FC<{
  course: CoursesModelData
  level: number
}> = ({ course, level }) => {
  const baseIndent = 16
  const isLevelZero = level === 0
  const currentIndent = isLevelZero ? 0 : baseIndent

  const shouldShow = course.selected && !course.paid

  if (!shouldShow) return null

  return (
    <div className="space-y-2" style={{ marginLeft: currentIndent }}>
      <div className="flex justify-between items-center py-1">
        <span className={`${!isLevelZero && 'text-sm'}`}>{course.courseName}</span>
        {!course.paid && course.selected && (
          <span className="font-bold">
            <span className={`${course.promoCode?.promoCode && 'line-through'}`}>
              ${course.costUSD}
            </span>
            {course.promoCode && <span className="font-bold"> ${course.cartCostUSD}</span>}
          </span>
        )}
      </div>
      {course.classCourses
        ?.filter((classCourse) => classCourse.selected)
        .map((classCourse) => (
          <div
            key={classCourse.id}
            className="space-y-2"
            style={{ marginLeft: currentIndent + 32 }}
          >
            <div className="flex justify-between items-center py-1">
              <span className={'text-sm'}>{classCourse.class.className}</span>
            </div>
          </div>
        ))}
    </div>
  )
}
