'use client'

import React from 'react'
import { AssignmentDto, ClassTopicDto } from '@/services/LetterlyApi'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FileText, Video, MessageSquare } from 'lucide-react'
import { cn } from '@/utils/cn'
import Link from 'next/link'
import { useOrganization } from '@/hooks/useOrganization'

interface LessonSyllabusProps {
  assignments: AssignmentDto[]
  currentAssignmentId: number
  classTopic?: ClassTopicDto
  isPending: boolean
  isError: boolean
}

const getAssignmentTypeIcon = (type: string) => {
  const normalizedType = type.toUpperCase()
  switch (normalizedType) {
    case 'RECORDING':
      return <Video className="h-4 w-4" />
    case 'ESSAY':
    case 'WORKSHEET':
      return <FileText className="h-4 w-4" />
    case 'LESSON':
      return <Video className="h-4 w-4" />
    default:
      return <FileText className="h-4 w-4" />
  }
}

const getAssignmentTypeLabel = (type: string) => {
  const normalizedType = type.toUpperCase()
  switch (normalizedType) {
    case 'RECORDING':
      return 'RECORDING'
    case 'ESSAY':
      return 'ESSAY'
    case 'WORKSHEET':
      return 'WORKSHEET'
    case 'LESSON':
      return 'LESSON'
    default:
      return type
  }
}

export const LessonSyllabus: React.FC<LessonSyllabusProps> = ({
  assignments,
  currentAssignmentId,
  classTopic,
  isPending,
  isError
}) => {
  const { organization } = useOrganization()

  if (isPending) {
    return (
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Course Syllabus</h2>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-gray-100 animate-pulse rounded" />
          ))}
        </div>
      </Card>
    )
  }

  if (isError || !assignments.length) {
    return (
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Course Syllabus</h2>
        <p className="text-gray-500 text-sm">No assignments available</p>
      </Card>
    )
  }

  // Group assignments by class topic
  const groupedAssignments = assignments.reduce(
    (acc, assignment) => {
      // Use class topic title as the category, fallback to "Uncategorized" if missing
      const category = assignment.classTopic?.title || 'Uncategorized'
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(assignment)
      return acc
    },
    {} as Record<string, AssignmentDto[]>
  )

  // Sort topics by order if available, otherwise maintain insertion order
  const sortedCategories = Object.keys(groupedAssignments).sort((a, b) => {
    const assignmentsA = groupedAssignments[a]
    const assignmentsB = groupedAssignments[b]
    const orderA = assignmentsA[0]?.classTopic?.order ?? 0
    const orderB = assignmentsB[0]?.classTopic?.order ?? 0
    return orderA - orderB
  })

  return (
    <Card className="p-6 sticky top-24">
      <h2 className="text-xl font-semibold mb-4">Course Syllabus</h2>
      <div className="space-y-6">
        {sortedCategories.map((category) => {
          const categoryAssignments = groupedAssignments[category]
          return (
            <div key={category}>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              {category}
            </h3>
            <div className="space-y-2">
              {categoryAssignments.map((assignment) => {
                // Handle both string and number ID comparisons
                const isCurrent =
                  String(assignment.id) === String(currentAssignmentId) ||
                  Number(assignment.id) === Number(currentAssignmentId)
                const assignmentType = (
                  assignment.assignmentType?.assignmentType || 'LESSON'
                ).toUpperCase()
                const typeIcon = getAssignmentTypeIcon(assignmentType)
                const typeLabel = getAssignmentTypeLabel(assignmentType)

                // Determine the route based on assignment type
                const getAssignmentRoute = (type: string, id: number) => {
                  const normalizedType = type.toUpperCase()
                  if (normalizedType === 'LESSON') {
                    return `/${organization}/student/assignments/lesson/${id}`
                  } else if (normalizedType === 'ESSAY') {
                    return `/${organization}/student/assignments/essay/${id}`
                  } else if (normalizedType === 'WORKSHEET') {
                    return `/${organization}/student/assignments/worksheet/${id}`
                  } else if (normalizedType === 'RECORDING') {
                    return `/${organization}/student/assignments/recording/${id}`
                  }
                  // For other types, keep the lesson route as fallback
                  return `/${organization}/student/assignments/lesson/${id}`
                }

                return (
                  <Link
                    key={assignment.id}
                    href={getAssignmentRoute(assignmentType, assignment.id)}
                    className={cn(
                      'block p-3 rounded-lg border-2 transition-colors',
                      isCurrent
                        ? 'bg-purple-200 border-purple-600 shadow-md ring-2 ring-primary'
                        : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900">
                            {assignment.assignmentName}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            {typeIcon}
                            {typeLabel}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
