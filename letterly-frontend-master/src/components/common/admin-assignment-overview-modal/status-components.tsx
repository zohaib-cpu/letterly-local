'use client'

import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { getStatusEmoji, getStatusColor, type StatusObject } from './types'
import type { StatusTooltipProps, StatusBadgeWithEmojiProps } from './component-types'

// =============================================================================
// STATUS COMPONENTS
// =============================================================================

export const StatusTooltip: React.FC<StatusTooltipProps> = ({
  status,
  daysUntilDue: _daysUntilDue,
  daysOverdue: _daysOverdue,
  label,
  submissionsOverview: _submissionsOverview,
  submittedAt: _submittedAt
}) => {
  // Handle both old string format and new StatusObject format
  const statusObject =
    typeof status === 'string'
      ? { code: status, text: status, color: 'blue' as const }
      : (status as StatusObject)

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          className="mr-1 cursor-default"
          aria-label={`${label} status: ${statusObject.text}`}
          role="img"
        >
          {getStatusEmoji(statusObject)}
        </span>
      </TooltipTrigger>
      <TooltipContent>
        {label} status: {statusObject.text}
      </TooltipContent>
    </Tooltip>
  )
}

export const StatusBadgeWithEmoji: React.FC<StatusBadgeWithEmojiProps> = ({
  statusType: _statusType,
  rawStatus,
  daysUntilDue: _daysUntilDue,
  daysOverdue: _daysOverdue,
  getStatusColor: _getStatusColorProp,
  submissionsOverview: _submissionsOverview,
  submittedAt: _submittedAt
}) => {
  // Handle both old string format and new StatusObject format
  const statusObject =
    typeof rawStatus === 'string'
      ? { code: rawStatus, text: rawStatus, color: 'blue' as const }
      : (rawStatus as StatusObject)
  const variant = getStatusColor(statusObject)
  const emoji = getStatusEmoji(statusObject)

  return (
    <Badge variant={variant} className="text-xs text-black rounded-lg py-1 px-2 whitespace-nowrap">
      <span className="mr-2" aria-label={statusObject.text} role="img">
        {emoji}
      </span>
      <span className="sr-only">{statusObject.text}: </span>
      {statusObject.text}
    </Badge>
  )
}
