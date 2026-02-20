'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { formatLateBy } from '../types'

export interface RawSubmissionData {
  id: number
  submissionAt: string
  submissionRound: number
  followedInstructions: boolean
  onTimeSubmission: boolean
  // Detailed timing information
  completedOnTime: boolean
  daysCompletedEarlyLate: number // Negative = early, positive = late
  processingComplete: boolean
}

interface SubmissionHeaderProps {
  rawSubmission: RawSubmissionData
  dueAt: string | null
}

export const SubmissionHeader: React.FC<SubmissionHeaderProps> = ({ rawSubmission, dueAt }) => (
  <Card data-testid={`admin-submission-header-${rawSubmission.id}`}>
    <CardContent className="pt-6">
      {/* Submission Metrics */}
      <div
        className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t"
        data-testid="admin-submission-metrics"
      >
        <div className="text-center" data-testid="admin-submission-instructions-metric">
          <div className="text-sm text-muted-foreground">Instructions Followed</div>
          <div
            className="text-lg font-semibold text-green-600"
            data-testid="admin-submission-instructions-status"
          >
            {rawSubmission.followedInstructions ? '✓' : '✗'}
          </div>
        </div>
        <div className="text-center" data-testid="admin-submission-timing-metric">
          <div className="text-sm text-muted-foreground">Timing Status</div>
          <div
            className={`text-lg font-semibold ${rawSubmission.onTimeSubmission ? 'text-green-600' : 'text-red-600'}`}
            data-testid="admin-submission-timing-status"
          >
            {rawSubmission.onTimeSubmission ? '✓ On Time' : '✗ Late'}
          </div>
          {!rawSubmission.onTimeSubmission && dueAt && (
            <div className="text-xs text-red-500 mt-1" data-testid="admin-submission-late-info">
              {formatLateBy(dueAt, rawSubmission.submissionAt) || 'Late submission'}
            </div>
          )}
        </div>
      </div>
    </CardContent>
  </Card>
)
