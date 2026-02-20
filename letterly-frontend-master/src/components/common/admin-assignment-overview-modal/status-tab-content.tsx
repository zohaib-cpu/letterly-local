'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadgeWithEmoji } from './status-components'
import { formatDateInfo } from './admin-assignment-utils'
import { getStatusColor } from './types'
import type { StatusTabContentProps } from './component-types'

// Helper component for date display with tooltip
const DateWithTooltip: React.FC<{ dateString: string | null }> = ({ dateString }) => {
  const dateInfo = formatDateInfo(dateString)
  if (!dateInfo) return <span>Not set</span>

  return (
    <span title={dateInfo.utc} className="cursor-help">
      {dateInfo.formattedLocal}
    </span>
  )
}

// Until sometime laser Activity is not supported
const activityEnabled = false

// =============================================================================
// STATUS TAB CONTENT COMPONENT
// =============================================================================

export const StatusTabContent: React.FC<StatusTabContentProps> = ({ data }) => {
  return (
    <>
      {/* Status Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Student Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Status Badge */}
            <div className="flex items-center gap-3">
              <StatusBadgeWithEmoji
                statusType="Submission"
                rawStatus={
                  data.submissionStatus || { code: 'UNKNOWN', text: 'Unknown', color: 'blue' }
                }
                daysUntilDue={data.daysUntilDue}
                daysOverdue={data.daysOverdue}
                getStatusColor={getStatusColor as any}
                submissionsOverview={data.submissionsOverview}
                submittedAt={data.submittedAt}
              />
            </div>

            {/* Assignment Details */}
            <div className="space-y-2 text-sm">
              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                {data.daysSubmittedEarlyLate !== undefined && data.submittedAt && (
                  <>
                    <div className="text-muted-foreground">Submission Timing:</div>
                    <div
                      className={`font-medium ${data.daysSubmittedEarlyLate <= 0 ? 'text-green-600' : 'text-red-600'}`}
                    >
                      {data.daysSubmittedEarlyLate <= 0
                        ? `${Math.abs(data.daysSubmittedEarlyLate)} days early`
                        : `${data.daysSubmittedEarlyLate} days late`}
                    </div>
                  </>
                )}
                <div className="text-muted-foreground">Assignment Due:</div>
                <div className="font-medium">
                  <DateWithTooltip dateString={data.dueAt} />
                </div>

                {data.submittedAt && (
                  <>
                    <div className="text-muted-foreground">Submitted:</div>
                    <div className="font-medium">
                      <DateWithTooltip dateString={data.submittedAt} />
                    </div>
                  </>
                )}

                <div className="text-muted-foreground">Word Count:</div>
                <div className="font-medium">
                  {data.submissionsOverview?.latestSubmission?.wordCount?.toLocaleString() || 'n/a'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Coach Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Status Badge */}
            <div className="flex items-center gap-3">
              <StatusBadgeWithEmoji
                statusType="Grading"
                rawStatus={
                  data.feedbackStatus || { code: 'UNKNOWN', text: 'Unknown', color: 'blue' }
                }
                daysUntilDue={data.daysUntilDue}
                daysOverdue={data.daysOverdue}
                getStatusColor={getStatusColor as any}
                submissionsOverview={data.submissionsOverview}
                submittedAt={data.submittedAt}
              />
            </div>

            {/* Coach Feedback Details */}
            <div className="space-y-2 text-sm">
              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                {/* Feedback Timing - only show if actually completed */}
                {data.daysGradedEarlyLate !== undefined && (
                  <>
                    <div className="text-muted-foreground">Feedback Timing:</div>
                    <div
                      className={`font-medium ${data.daysGradedEarlyLate <= 0 ? 'text-green-600' : 'text-red-600'}`}
                    >
                      {data.daysGradedEarlyLate <= 0
                        ? `${Math.abs(data.daysGradedEarlyLate)} days early`
                        : `${data.daysGradedEarlyLate} days late`}
                    </div>
                  </>
                )}

                {/* Turnaround Time */}
                {data.coachFeedbackTiming?.turnaroundDaysAvailable && (
                  <>
                    <div className="text-muted-foreground">Turnaround Time:</div>
                    <div className="font-medium">
                      {data.coachFeedbackTiming.turnaroundDaysAvailable} days
                    </div>
                  </>
                )}

                {/* Feedback Period Started */}
                {data.coachFeedbackTiming?.feedbackPeriodStartedAt && (
                  <>
                    <div className="text-muted-foreground">Feedback Period Started:</div>
                    <div className="font-medium">
                      <DateWithTooltip
                        dateString={data.coachFeedbackTiming.feedbackPeriodStartedAt}
                      />
                    </div>
                  </>
                )}

                {/* Only show feedback when actually submitted */}
                {data.coachFeedbackTiming?.feedbackClosedAt && (
                  <>
                    <div className="text-muted-foreground">Feedback Submitted:</div>
                    <div className="font-medium">
                      <DateWithTooltip dateString={data.coachFeedbackTiming.feedbackClosedAt} />
                    </div>
                  </>
                )}

                {/* Closed Status */}
                <div className="text-muted-foreground">Closed:</div>
                <div className="font-medium">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      data.submissionsOverview?.latestSubmission?.closed
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}
                  >
                    {data.submissionsOverview?.latestSubmission?.closed ? 'Yes' : 'No'}
                  </span>
                </div>

                {/* Days Remaining - only show if feedback not yet submitted and not already graded */}
                {data.coachFeedbackTiming?.daysRemaining !== undefined &&
                  !data.coachFeedbackTiming?.feedbackClosedAt &&
                  !data.gradedAt && (
                    <>
                      <div className="text-muted-foreground">Days Remaining:</div>
                      <div
                        className={`font-medium ${data.coachFeedbackTiming.daysRemaining >= 0 ? 'text-green-600' : 'text-red-600'}`}
                      >
                        {data.coachFeedbackTiming.daysRemaining}
                      </div>
                    </>
                  )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Timeline */}
      {activityEnabled && data.activity && data.activity.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-border bg-gray-50 dark:bg-gray-800">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Actor
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Action
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Details
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      When
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(data.activity || []).slice(0, 10).map((activity, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-150 cursor-default"
                    >
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                        {activity.actor}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 capitalize">
                        {activity.type}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                        {activity.details}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-500">
                        <DateWithTooltip dateString={activity.at} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
