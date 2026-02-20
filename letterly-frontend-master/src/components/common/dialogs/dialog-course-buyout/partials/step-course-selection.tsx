import React from 'react'
import { CourseSelectorList } from './course-selector-list'

export const StepCourseSelection: React.FC = () => {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h2 className="text-xl font-semibold mb-2">Select Your Course</h2>
        <p className="text-gray-600 mb-6 text-sm">
          Please select the course offering you are interested in.
        </p>
      </div>
      <CourseSelectorList />
    </div>
  )
}
