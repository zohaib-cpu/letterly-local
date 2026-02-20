import React from 'react'
import { SpecificStudentCourses } from './specific-student-courses'
import { StudentDetails } from './student-details/student-details'
import { StudentBio } from './student-bio/student-bio'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'

export const SpecificStudentTab: React.FC<{ studentId: number }> = ({ studentId }) => {
  return (
    <div className="space-y-4">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem
          value="student-details"
          className="border rounded-lg bg-white shadow-sm mb-4"
        >
          <AccordionTrigger className="px-6 py-4 text-lg font-medium hover:no-underline">
            Student Details
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-4">
            <StudentDetails studentId={studentId} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="student-bio" className="border rounded-lg bg-white shadow-sm">
          <AccordionTrigger className="px-6 py-4 text-lg font-medium hover:no-underline">
            Student Bio
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-4">
            <StudentBio studentId={studentId} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <SpecificStudentCourses />
    </div>
  )
}
