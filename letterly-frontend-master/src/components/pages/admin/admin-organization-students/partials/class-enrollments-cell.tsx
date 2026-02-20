import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { useOrganization } from '@/hooks/useOrganization'
import { useAdminStudentEnrollments } from '@/services/query/useAdminStudentEnrollments'
import { StatusBadge } from '@/components/common/status-badge/status-badge'

interface ClassEnrollmentsCellProps {
  studentId: number
  classStats: {
    activeClassCount: number
    totalEnrolledCount: number
  }
}

export const ClassEnrollmentsCell: React.FC<ClassEnrollmentsCellProps> = ({
  studentId,
  classStats
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const { organization } = useOrganization()

  const { data, isLoading } = useAdminStudentEnrollments([studentId.toString(), organization, {}], {
    enabled: isExpanded && !!studentId && !!organization
  })

  const enrollments = data?.rawData?.data || []

  const handleToggle = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <div className="space-y-2">
      {/* Summary row */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col text-sm">
          <span className="text-green-600 font-medium">
            Active in Active Classes: {classStats.activeClassCount}
          </span>
          <span className="text-gray-600">Total Enrollments: {classStats.totalEnrolledCount}</span>
        </div>
        {classStats.totalEnrolledCount > 0 && (
          <Button variant="ghost" size="icon" onClick={handleToggle} className="h-6 w-6 p-0">
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>
        )}
      </div>

      {/* Expanded details */}
      {isExpanded && (
        <div className="mt-2 space-y-2 border-l-2 border-gray-200 pl-3">
          {isLoading ? (
            <div className="text-xs text-gray-500">Loading enrollments...</div>
          ) : enrollments && enrollments.length > 0 ? (
            enrollments.map((enrollment: any) => (
              <div key={enrollment.class.id} className="space-y-1">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{enrollment.class.className}</div>
                    <div className="text-xs text-gray-500">{enrollment.course.courseName}</div>
                    <div className="text-xs text-gray-400">
                      Program: {enrollment.course.program.programName}
                    </div>
                  </div>

                  {/* Enrollment & Class Status */}
                  <div className="ml-2 flex-shrink-0 space-y-1">
                    {/* Enrollment Status */}
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-600 font-medium">Enrollment:</span>
                      {enrollment.userLinkStatus?.id ? (
                        <StatusBadge
                          userLinkStatusId={Number(enrollment.userLinkStatus.id)}
                          showConsistencyWarning={false}
                          className="px-1 text-xs"
                        />
                      ) : (
                        <Badge variant="published" className="px-1 text-xs">
                          Active
                        </Badge>
                      )}
                    </div>

                    {/* Class Status */}
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-600 font-medium">Class:</span>
                      <Badge
                        variant={enrollment.class.active ? 'published' : 'closed'}
                        className="px-1 text-xs"
                      >
                        {enrollment.class.active ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Coach information - temporarily simplified for performance */}
                <div className="text-xs text-gray-400 italic">
                  Coach information available in main class view
                </div>

                {/* Class dates */}
                <div className="text-xs text-gray-400">
                  {new Date(enrollment.class.startAt).toLocaleDateString()} -{' '}
                  {new Date(enrollment.class.endAt).toLocaleDateString()}
                </div>
              </div>
            ))
          ) : (
            <div className="text-xs text-gray-500">No enrollments found</div>
          )}
        </div>
      )}
    </div>
  )
}
