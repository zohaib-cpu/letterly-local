'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import DetailsRow from '@/components/common/form/dialog-form/partials/details-row'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'
import { LoadingState, ErrorState } from './admin-modal-ui-components'
import { detailsRowClassName } from './admin-assignment-utils'
import type { AssignmentTabContentProps } from './component-types'
import type { RubricTypeDto } from '@/services/LetterlyApi'

// =============================================================================
// HELPER COMPONENTS
// =============================================================================

interface TruncatedDetailsRowProps {
  label: string
  value: string
  type?: 'default' | 'date' | 'badge'
  className?: string
  maxLength?: number
}

const TruncatedDetailsRow: React.FC<TruncatedDetailsRowProps> = ({
  label,
  value,
  type = 'default',
  className,
  maxLength = 50
}) => {
  const shouldTruncate = value && value.length > maxLength
  const displayValue = shouldTruncate ? `${value.slice(0, maxLength)}...` : value

  if (shouldTruncate) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="cursor-help">
              <DetailsRow
                label={label}
                value={displayValue}
                type={type === 'badge' ? 'default' : type}
                className={className}
              />
            </div>
          </TooltipTrigger>
          <TooltipContent side="top" className="max-w-xs">
            <p className="text-sm">{value}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }

  return (
    <DetailsRow
      label={label}
      value={value}
      type={type === 'badge' ? 'default' : type}
      className={className}
    />
  )
}

// =============================================================================
// ASSIGNMENT TAB CONTENT COMPONENT
// =============================================================================

export const AssignmentTabContent: React.FC<AssignmentTabContentProps> = ({
  assignmentDetails,
  isLoading,
  error,
  courseName
}) => {
  if (isLoading) {
    return <LoadingState message="Loading assignment details..." />
  }

  if (error) {
    return <ErrorState message="Unable to load assignment details" />
  }

  if (!assignmentDetails?.rawData) {
    return (
      <div
        className="flex flex-col items-center justify-center p-8 space-y-4"
        data-testid="admin-assignment-details-not-found"
      >
        <p className="text-sm text-muted-foreground">No assignment details available</p>
      </div>
    )
  }

  const assignment = assignmentDetails.rawData
  const { assignmentDescription, assignmentInstructions, rubricTypes } = assignment

  const {
    createdAt,
    assignmentType,
    maxRounds,
    classTopic,
    assignmentClassification,
    publishingAllowed,
    updatedAt,
    readingDifficultyLevel,
    rubricName,
    turnAroundTime,
    dueDate
  } = assignment

  return (
    <div className="space-y-6" data-testid="admin-assignment-tab-content">
      {/* Assignment Details */}
      <Card data-testid="admin-assignment-details-card">
        <CardContent className="p-2">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-1.5"
            data-testid="admin-assignment-details-grid"
          >
            {courseName && (
              <TruncatedDetailsRow
                label="Course"
                value={courseName}
                className={detailsRowClassName}
                maxLength={40}
              />
            )}
            <TruncatedDetailsRow
              label="Class"
              value={classTopic?.class?.className || 'Not specified'}
              className={detailsRowClassName}
              maxLength={30}
            />
            <TruncatedDetailsRow
              label="Lesson"
              value={classTopic?.title || 'Not specified'}
              className={detailsRowClassName}
              maxLength={35}
            />
            <DetailsRow
              label="Publishing"
              value={publishingAllowed ? 'Yes' : 'No'}
              className={detailsRowClassName}
            />
            <TruncatedDetailsRow
              label="Reading Difficulty Level"
              value={readingDifficultyLevel?.description || 'Not specified'}
              className={detailsRowClassName}
              maxLength={25}
            />
            {rubricName && (
              <TruncatedDetailsRow
                label="Rubric"
                value={rubricName?.rubricName || 'Not specified'}
                className={detailsRowClassName}
                maxLength={35}
              />
            )}
            <DetailsRow
              label="Turn Around"
              value={
                typeof turnAroundTime === 'number'
                  ? `${turnAroundTime} hr${turnAroundTime === 1 ? '' : 's'}`
                  : 'Not specified'
              }
              className={detailsRowClassName}
            />
            {assignmentType?.assignmentType && (
              <TruncatedDetailsRow
                label="Type"
                value={assignmentType?.assignmentType || 'Not specified'}
                type="badge"
                className={detailsRowClassName}
                maxLength={20}
              />
            )}
            {assignmentClassification?.assignmentType && (
              <TruncatedDetailsRow
                label="Classification"
                value={assignmentClassification?.assignmentType || 'Not specified'}
                type="badge"
                className={detailsRowClassName}
                maxLength={25}
              />
            )}
            {maxRounds && (
              <DetailsRow
                label="Max Rounds"
                value={`${maxRounds}`}
                className={detailsRowClassName}
              />
            )}
            {dueDate && (
              <DetailsRow
                label="Due Date"
                value={dueDate}
                type="date"
                className={`whitespace-nowrap ${detailsRowClassName}`}
              />
            )}
            {createdAt && (
              <DetailsRow
                label="Created"
                value={createdAt}
                type="date"
                className={`whitespace-nowrap ${detailsRowClassName}`}
              />
            )}
            {updatedAt && (
              <DetailsRow
                label="Updated"
                value={updatedAt}
                type="date"
                className={`whitespace-nowrap ${detailsRowClassName}`}
              />
            )}
          </div>
        </CardContent>
      </Card>

      {/* Assignment Description */}
      {assignmentDescription && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Description</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="max-h-64 w-full rounded-md border p-4 overflow-y-auto">
              <RichTextDisplay content={assignmentDescription} className="text-sm" />
            </ScrollArea>
          </CardContent>
        </Card>
      )}

      {/* Assignment Instructions */}
      {assignmentInstructions && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="max-h-64 w-full rounded-md border p-4 overflow-y-auto">
              <RichTextDisplay content={assignmentInstructions} className="text-sm" />
            </ScrollArea>
          </CardContent>
        </Card>
      )}

      {/* Rubrics/Grading Criteria */}
      {rubricTypes && rubricTypes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Grading Criteria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {assignment.rubricName?.rubricName && (
                <div className="text-sm text-muted-foreground">
                  Rubric:{' '}
                  <span className="font-medium text-foreground">
                    {assignment.rubricName.rubricName}
                  </span>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(rubricTypes || []).map((rubric: RubricTypeDto) => (
                  <div
                    key={rubric.id ?? rubric.code}
                    className="p-3 bg-muted rounded-lg flex items-start justify-between"
                  >
                    <div>
                      <h4 className="font-medium text-sm">{rubric.rubricType}</h4>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Max</div>
                      <div className="text-sm font-semibold">{rubric.maxGrade}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* TODO: Reading Materials & Documents section temporarily hidden - restore when needed */}
      {/* {(documents?.length > 0 || classDocuments?.length > 0 || classTopicDocuments?.length > 0) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Reading Materials & Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <DocumentList title="Assignment Materials" documents={documents} />
              <DocumentList title="Lesson Materials" documents={classTopicDocuments} />
              <DocumentList title="Class Materials" documents={classDocuments} />
            </div>
          </CardContent>
        </Card>
      )} */}
    </div>
  )
}
