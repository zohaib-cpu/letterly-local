import React, { useState } from 'react'
import { useClassStudents } from '@/services/query/useClassStudents'
import { useOrganization } from '@/hooks/useOrganization'
import { useClassId } from '@/hooks/useClassId'
import { useClassTopicId } from '@/hooks/useClassTopicId'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { SimpleUserDto } from '@/services/LetterlyApi'
import { StudentAssignmentChart } from './student-assignment-chart'
import { ClassTopicSelector } from './class-topic-selector'
import { BarChart3, Users } from 'lucide-react'
import { cn } from 'utils/cn'

type ViewMode = 'list' | 'chart'

export const StudentsTab: React.FC = () => {
  const { organization } = useOrganization()
  const { classId } = useClassId()
  const { classTopicId } = useClassTopicId()
  const [viewMode, setViewMode] = useState<ViewMode>('chart')

  const {
    data: studentsData,
    error,
    isError,
    isPending
  } = useClassStudents([classId, organization], { enabled: !!classId && !!organization })

  if (isPending) {
    return <ViewLoadingTable />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  const students: SimpleUserDto[] = Array.isArray(studentsData)
    ? studentsData
    : studentsData && Array.isArray((studentsData as any).data)
      ? (studentsData as any).data
      : []

  if (students.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="text-gray-500 text-lg font-medium mb-2">No students enrolled yet</div>
          <div className="text-gray-400 text-sm">
            Students will appear here once they are enrolled in this class
          </div>
        </div>
      </div>
    )
  }

  const renderViewToggle = () => (
    <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
      <button
        onClick={() => setViewMode('chart')}
        className={cn(
          'flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors',
          viewMode === 'chart'
            ? 'bg-white text-gray-900 shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        )}
      >
        <BarChart3 className="w-4 h-4 mr-2" />
        Assignment Chart
      </button>
      <button
        onClick={() => setViewMode('list')}
        className={cn(
          'flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors',
          viewMode === 'list'
            ? 'bg-white text-gray-900 shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        )}
      >
        <Users className="w-4 h-4 mr-2" />
        Student List
      </button>
    </div>
  )

  const renderStudentsList = () => (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">Students ({students.length})</h3>
        {renderViewToggle()}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {students.map((student: SimpleUserDto) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {student.firstName} {student.lastName}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <a
                    href={`mailto:${student.email}`}
                    className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
                  >
                    {student.email}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  const renderChartView = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Student Assignment Overview</h3>
          <div className="max-w-md">
            <ClassTopicSelector />
          </div>
        </div>
        {renderViewToggle()}
      </div>

      {classTopicId ? (
        <div className="space-y-4">
          <div className="text-sm text-gray-600">
            Showing assignment progress for all students in the selected class topic
          </div>
          <StudentAssignmentChart />
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-8">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <div className="text-gray-500 text-lg font-medium mb-2">Select a Class Topic</div>
            <div className="text-gray-400 text-sm">
              Choose a class topic from the dropdown above to view the student assignment chart
            </div>
          </div>
        </div>
      )}
    </div>
  )

  return (
    <div className="space-y-4">
      {viewMode === 'chart' ? renderChartView() : renderStudentsList()}
    </div>
  )
}
