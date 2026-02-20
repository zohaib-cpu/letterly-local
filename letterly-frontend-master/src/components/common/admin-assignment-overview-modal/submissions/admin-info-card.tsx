'use client'

import React from 'react'
import type { AdminInfoCardProps } from './submission-types'

// =============================================================================
// ADMIN INFO CARD COMPONENT
// =============================================================================

/**
 * Displays contextual information to admin users about the submission view mode.
 * Shows different messages based on whether enhanced highlighting is available.
 *
 * @param isDraft - Whether this is a draft submission
 * @param isClosedFeedback - Whether this is a closed feedback submission
 * @param hasHighlightingData - Whether rich highlighting data is available
 * @returns Info card component or null if not applicable
 */
export const AdminInfoCard: React.FC<AdminInfoCardProps> = ({
  isDraft: _isDraft,
  isClosedFeedback: _isClosedFeedback,
  hasHighlightingData: _hasHighlightingData
}) => {
  // Remove content type warnings - they're not providing value to users
  return null
}

// =============================================================================
// MESSAGE COMPONENTS
// =============================================================================

interface EnhancedViewMessageProps {
  viewerAudience: string
  isFeedback: boolean
}

const _EnhancedViewMessage: React.FC<EnhancedViewMessageProps> = ({
  viewerAudience,
  isFeedback
}) => (
  <p>
    ✨ <strong>Enhanced View Active:</strong> You&apos;re seeing the same highlighted, interactive
    view that {viewerAudience} see, complete with embedded feedback highlights and comments.
    {isFeedback && ' This includes all coach annotations and grading rubrics.'}
  </p>
)

interface SimplifiedViewMessageProps {
  submissionType: string
}

const _SimplifiedViewMessage: React.FC<SimplifiedViewMessageProps> = ({ submissionType }) => (
  <p>
    📄 <strong>Simplified Text View:</strong> This {submissionType} would normally show highlighting
    and inline comments, but the rich text data is missing or wasn&apos;t saved with highlighting
    information. You&apos;re seeing a plain text representation of the content.
  </p>
)
