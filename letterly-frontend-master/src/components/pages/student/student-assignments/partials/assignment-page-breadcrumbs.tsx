'use client'

import Link from 'next/link'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { useOrganization } from '@/hooks/useOrganization'
import { AssignmentDto } from '@/services/LetterlyApi'
import { COMMON_LABELS } from '@/data/labels'
import { slugify } from '@/utils/slugify'
import { URL_PARAMS } from '@/data/url-params'

interface AssignmentBreadcrumbsProps {
  assignment: AssignmentDto
}

export const AssignmentBreadcrumbs: React.FC<AssignmentBreadcrumbsProps> = ({ assignment }) => {
  const { organization } = useOrganization()

  const classId = assignment.class?.id || assignment.classTopic?.class?.id

  // Get class name - try multiple sources
  const rawClassName =
    assignment.class?.className ||
    assignment.classTopic?.class?.className ||
    (assignment.classTopic?.class as any)?.className ||
    undefined

  // Format class name to match class page breadcrumb format (capitalize each word)
  // This matches the formatBreadcrumbLabel logic used in useGenerateBreadcrumbs
  const formatClassName = (name: string): string => {
    if (!name) return name
    // Split by spaces or hyphens, capitalize first letter of each word, join with spaces
    return name
      .split(/[\s-]+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
  }

  const className = rawClassName ? formatClassName(rawClassName) : undefined
  const assignmentName = assignment.assignmentName

  // Determine assignment type and route path
  const assignmentType = assignment.assignmentType?.assignmentType?.toUpperCase() || 'LESSON'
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
    // Default to lesson route for other types
    return `/${organization}/student/assignments/lesson/${id}`
  }

  const breadcrumbs = [
    {
      label: COMMON_LABELS.DASHBOARD,
      href: `/${organization}/student`
    },
    {
      label: 'Classroom',
      href: `/${organization}/student/classroom`
    }
  ]

  // Add class breadcrumb if we have class info
  // Always show the class name if we have it, even if it's the literal string "Class"
  if (classId && className) {
    breadcrumbs.push({
      label: className,
      href: `/${organization}/student/classroom/${slugify(className)}?${URL_PARAMS.CLASS_ID}=${classId}`
    })
  } else if (classId) {
    // Only show "Class" as fallback if we have classId but no className
    breadcrumbs.push({
      label: 'Class',
      href: `/${organization}/student/classroom/class?${URL_PARAMS.CLASS_ID}=${classId}`
    })
  }

  breadcrumbs.push({
    label: assignmentName,
    href: getAssignmentRoute(assignmentType, assignment.id)
  })

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbs.map((crumb, index) => (
          <BreadcrumbItem key={crumb.href}>
            {index === breadcrumbs.length - 1 ? (
              crumb.label
            ) : (
              <>
                <Link href={crumb.href}>{crumb.label}</Link>
                <BreadcrumbSeparator />
              </>
            )}
          </BreadcrumbItem>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

// Backward compatibility export
export const LessonAssignmentBreadcrumbs = AssignmentBreadcrumbs
