import React from 'react'
import { useClassId } from '@/hooks/useClassId'
import { useClass } from '@/services/query/useClass'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { format } from 'date-fns'
import {
  Calendar,
  Clock,
  Users,
  BookOpen,
  User,
  CheckCircle,
  XCircle,
  Info,
  FileText,
  TrendingUp
} from 'lucide-react'
import { useClassAssignmentCounts } from '@/services/query/useClassAssignmentCounts'

export const DetailsTab: React.FC = () => {
  const { classId } = useClassId()
  const { organization } = useOrganization()
  const { data, isPending, isError, error } = useClass([classId, organization])

  const { data: assignmentCounts } = useClassAssignmentCounts([organization, classId], {
    enabled: !!organization && !!classId
  })

  if (isPending) {
    return <ViewLoadingTable />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  const classData = data.rawData

  const formatDateTime = (dateString: string) => {
    try {
      return format(new Date(dateString), 'PPP p')
    } catch {
      return 'Invalid date'
    }
  }

  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} minutes`
    }
    const hours = Math.floor(minutes / 60)
    const remainingMinutes = minutes % 60
    if (remainingMinutes === 0) {
      return `${hours} ${hours === 1 ? 'hour' : 'hours'}`
    }
    return `${hours}h ${remainingMinutes}m`
  }

  return (
    <div className="space-y-6">
      {/* Class Information */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 flex items-center">
            <Info className="w-5 h-5 mr-2" />
            Class Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Class Name</label>
              <p className="text-sm text-gray-900">{classData.className}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Class Type</label>
              <p className="text-sm text-gray-900">
                {classData.classType?.classType || 'Not specified'}
              </p>
            </div>
            {classData.description && (
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-500 mb-1">Description</label>
                <p className="text-sm text-gray-900">{classData.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Schedule Information */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Schedule
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Start Date</label>
              <p className="text-sm text-gray-900">{formatDateTime(classData.startAt)}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">End Date</label>
              <p className="text-sm text-gray-900">{formatDateTime(classData.endAt)}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Duration</label>
              <p className="text-sm text-gray-900 flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                {formatDuration(classData.duration)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* All Coaches Information */}
      {((classData.coaches && classData.coaches.length > 0) || classData.coach) && (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Assigned Coaches
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {/* Main Class Coach */}
              {classData.coach && (
                <div className="flex items-center space-x-4 pb-4 border-b border-gray-100">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-gray-900">
                        {classData.coach.firstName} {classData.coach.lastName}
                      </p>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Main Coach
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">
                      {classData.coach.fullUserName || 'No contact available'}
                    </p>
                  </div>
                </div>
              )}

              {/* Additional Coaches */}
              {classData.coaches && classData.coaches.length > 0 && (
                <div className="space-y-3">
                  {classData.coaches.map((coach) => (
                    <div key={coach.id} className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-green-600" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {coach.firstName} {coach.lastName}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* No additional coaches message */}
              {(!classData.coaches || classData.coaches.length === 0) && classData.coach && (
                <p className="text-sm text-gray-500 italic">
                  No additional coaches assigned to this class.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Status and Statistics */}
      <div className="space-y-6">
        {/* Status */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Status</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Active</span>
                <div className="flex items-center">
                  {classData.active ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-600">Yes</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-500 mr-1" />
                      <span className="text-sm text-red-600">No</span>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Closed</span>
                <div className="flex items-center">
                  {classData.closed ? (
                    <>
                      <XCircle className="w-4 h-4 text-red-500 mr-1" />
                      <span className="text-sm text-red-600">Yes</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-600">Open</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Basic Statistics */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Class Statistics
            </h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Users className="w-4 h-4 text-blue-500 mr-1" />
                </div>
                <p className="text-2xl font-semibold text-gray-900">
                  {classData.studentsCount || 0}
                </p>
                <p className="text-xs text-gray-500">Students</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <BookOpen className="w-4 h-4 text-green-500 mr-1" />
                </div>
                <p className="text-2xl font-semibold text-gray-900">{classData.topicsCount || 0}</p>
                <p className="text-xs text-gray-500">Topics</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <BookOpen className="w-4 h-4 text-purple-500 mr-1" />
                </div>
                <p className="text-2xl font-semibold text-gray-900">
                  {classData.coursesCount || 0}
                </p>
                <p className="text-xs text-gray-500">Courses</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <User className="w-4 h-4 text-orange-500 mr-1" />
                </div>
                <p className="text-2xl font-semibold text-gray-900">
                  {classData.coachesCount || 0}
                </p>
                <p className="text-xs text-gray-500">Coaches</p>
              </div>
            </div>
          </div>
        </div>

        {/* Assignment Statistics */}
        {assignmentCounts && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Assignment Counts by Type */}
            {(assignmentCounts as any)?.data?.counts &&
              (assignmentCounts as any).data.counts.length > 0 && (
                <div className="bg-white rounded-lg shadow">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900 flex items-center">
                      <FileText className="w-5 h-5 mr-2" />
                      Assignment Types (beta feature in progress)
                    </h3>
                  </div>
                  <div className="p-6">
                    <div className="space-y-3">
                      {(assignmentCounts as any).data.counts.map((count: any, index: number) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">{count.assignmentType}</span>
                          <span className="text-lg font-semibold text-gray-900">{count.count}</span>
                        </div>
                      ))}
                      <div className="border-t pt-3 mt-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-900">
                            Total Assignments
                          </span>
                          <span className="text-xl font-bold text-gray-900">
                            {(assignmentCounts as any).data.totalAssignments}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            {/* Assignment Status Counts */}
            {(assignmentCounts as any)?.data?.statusCounts && (
              <div className="bg-white rounded-lg shadow">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Assignment Status (beta feature in progress)
                  </h3>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Drafts</span>
                      <span className="text-lg font-semibold text-orange-600">
                        {(assignmentCounts as any).data.statusCounts.totalDrafts}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Submissions</span>
                      <span className="text-lg font-semibold text-blue-600">
                        {(assignmentCounts as any).data.statusCounts.totalSubmissions}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Completed</span>
                      <span className="text-lg font-semibold text-green-600">
                        {(assignmentCounts as any).data.statusCounts.totalCompleted}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Documents */}
      {classData.documents && classData.documents.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Attached Documents</h3>
          </div>
          <div className="p-6">
            <div className="space-y-2">
              {classData.documents.map((doc) => (
                <div key={doc.id} className="flex items-center space-x-2 text-sm">
                  <BookOpen className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-900">{doc.title || `Document ${doc.id}`}</span>
                  <span className="text-gray-500">({doc.documentMimeType || 'Unknown type'})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
