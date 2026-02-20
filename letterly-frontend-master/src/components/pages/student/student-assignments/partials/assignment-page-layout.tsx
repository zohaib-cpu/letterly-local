'use client'

import React from 'react'
import { AssignmentDto } from '@/services/LetterlyApi'
import { AssignmentBreadcrumbs } from './assignment-page-breadcrumbs'
import { LessonSyllabus } from './lesson-syllabus'
import { AssignmentPageHeader } from './assignment-page-header'

interface AssignmentPageLayoutProps {
  assignment: AssignmentDto
  allAssignments: any[]
  syllabusPending: boolean
  syllabusError: boolean
  children: React.ReactNode // Content area (left column)
}

/**
 * Shared layout component for assignment pages
 * Provides consistent structure: breadcrumbs, header, grid layout with content and syllabus
 */
export const AssignmentPageLayout: React.FC<AssignmentPageLayoutProps> = ({
  assignment,
  allAssignments,
  syllabusPending,
  syllabusError,
  children
}) => {
  return (
    <section>
      {/* Custom Breadcrumbs - positioned at same level as class page breadcrumbs */}
      <nav>
        <AssignmentBreadcrumbs assignment={assignment} />
      </nav>

      <div className="max-w-7xl py-[5px] px-[5px] mt-8">
        {/* Page Header */}
        <AssignmentPageHeader assignment={assignment} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Content (varies by assignment type) */}
          <div className="lg:col-span-2 space-y-6">{children}</div>

          {/* Right Column - Course Syllabus */}
          <div className="lg:col-span-1">
            <LessonSyllabus
              assignments={allAssignments}
              currentAssignmentId={assignment.id}
              classTopic={assignment.classTopic}
              isPending={syllabusPending}
              isError={syllabusError}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
