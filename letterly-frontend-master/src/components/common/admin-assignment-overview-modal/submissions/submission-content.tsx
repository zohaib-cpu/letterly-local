'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable'
import { Descendant } from 'slate'

import { useFeedbackView } from '@/components/common/student-assignments-dialogs/student-essay/hooks/useFeedbackView'
import {
  DialogProvider,
  useDialogContext
} from '@/components/common/form/dialog-form/dialog-provider'
import { FormDataProvider } from '@/components/common/form/dialog-form/form-data-provider'
import {
  CommentsProvider,
  useCommentsContext
} from '@/components/common/editor/partials/comments-provider'
import { EducationalRichTextEditor } from '@/components/common/editor/educational-rich-text-editor'
import { AssessmentPanel } from '@/components/common/student-assignments-dialogs/partials/assessment-panel'
import { ensureValidContent } from '@/components/common/editor/utils/ensureValidContent'
import ReadingMaterials from '@/components/common/form/dialog-form/partials/reading-materials'
import {
  detectAssignmentType,
  isDocumentBasedAssignment,
  isVideoAssignment
} from './submission-utils'
import type { SubmissionContentProps } from './submission-types'
import type { AssignmentsData } from '@/components/common/student-assignments-dialogs/types'
import type { CommentElement } from '@/components/common/editor/types'
import type { FeedbackKnowledgePointDto } from '@/services/LetterlyApi'
import { format } from 'date-fns'
import { FileText } from 'lucide-react'
import WordIcon from 'assets/word-icon.svg'

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Converts admin feedback data to comment elements for display
 * Now includes both structured feedback AND coach comments from rawContent
 */
const convertAdminFeedbackToComments = (rawSubmission: any): CommentElement[] => {
  // Defensive: Validate input
  if (!rawSubmission || typeof rawSubmission !== 'object') {
    console.warn('convertAdminFeedbackToComments: Invalid rawSubmission provided', rawSubmission)
    return []
  }

  const submissionsOverview = rawSubmission.submissionsOverview || {}
  const allSubmissions = Array.isArray(submissionsOverview.allSubmissions)
    ? submissionsOverview.allSubmissions
    : []
  const comments: CommentElement[] = []

  // Helper function to extract comments from Slate.js rawContent with safety checks
  const extractCommentsFromRawContent = (nodes: any[], depth = 0): CommentElement[] => {
    // Defensive: Prevent infinite recursion
    if (depth > 10) {
      console.warn('extractCommentsFromRawContent: Maximum recursion depth reached')
      return []
    }

    // Defensive: Validate nodes parameter
    if (!Array.isArray(nodes)) {
      return []
    }

    try {
      return nodes.flatMap((node) => {
        // Defensive: Validate node structure
        if (!node || typeof node !== 'object') {
          return []
        }

        if (
          node.type === 'comment' &&
          typeof node.commentText === 'string' &&
          node.commentText.trim()
        ) {
          // Defensive: Sanitize and validate comment data
          const sanitizedCommentText = node.commentText.trim().substring(0, 5000) // Limit length
          const sanitizedSequenceOfText =
            typeof node.sequenceOfText === 'string'
              ? node.sequenceOfText.trim().substring(0, 1000)
              : ''

          // Extract coach/manual comments from rawContent
          const comment: CommentElement = {
            id:
              typeof node.id === 'string' || typeof node.id === 'number'
                ? String(node.id)
                : `raw-comment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            type: 'comment',
            commentText: sanitizedCommentText,
            sequenceOfText: sanitizedSequenceOfText,
            knowledgePointId:
              typeof node.knowledgePointId === 'string' || typeof node.knowledgePointId === 'number'
                ? String(node.knowledgePointId)
                : '',
            source:
              typeof node.source === 'number' && node.source >= 1 && node.source <= 3
                ? node.source
                : 2, // Default to coach source
            children: [{ text: '' }]
          }

          // Recursively extract from children with depth tracking
          const childComments = Array.isArray(node.children)
            ? extractCommentsFromRawContent(node.children, depth + 1)
            : []
          return [comment, ...childComments]
        }

        // Recursively check children for nested comments with depth tracking
        if (Array.isArray(node.children)) {
          return extractCommentsFromRawContent(node.children, depth + 1)
        }

        return []
      })
    } catch (error) {
      console.error('extractCommentsFromRawContent: Error processing nodes', error, nodes)
      return []
    }
  }

  // 1. First, get structured comments from detailedFeedback (AI comments)
  try {
    if (
      rawSubmission.detailedFeedback?.comments &&
      Array.isArray(rawSubmission.detailedFeedback.comments)
    ) {
      rawSubmission.detailedFeedback.comments.forEach((comment: any, index: number) => {
        // Defensive: Validate comment structure
        if (!comment || typeof comment !== 'object') {
          console.warn(`convertAdminFeedbackToComments: Invalid comment at index ${index}`, comment)
          return
        }

        if (!comment.text || typeof comment.text !== 'string' || !comment.text.trim()) {
          return
        }

        // Defensive: Sanitize comment data
        const sanitizedText = comment.text.trim().substring(0, 5000)
        const sanitizedSequenceOfText =
          typeof comment.sequenceOfText === 'string'
            ? comment.sequenceOfText.trim().substring(0, 1000)
            : ''

        comments.push({
          id: `admin-comment-detailed-${comment.id || index}`,
          type: 'comment',
          commentText: sanitizedText,
          sequenceOfText: sanitizedSequenceOfText,
          knowledgePointId:
            typeof comment.knowledgePointId === 'string' ||
            typeof comment.knowledgePointId === 'number'
              ? String(comment.knowledgePointId)
              : '',
          source: comment.author?.type === 'AI' ? 1 : 2,
          children: [{ text: '' }]
        })
      })
    }
  } catch (error) {
    console.error(
      'convertAdminFeedbackToComments: Error processing detailedFeedback comments',
      error
    )
  }

  // 2. Extract coach comments from rawContent (this is the missing piece!)
  try {
    if (rawSubmission.rawContent && Array.isArray(rawSubmission.rawContent)) {
      const rawContentComments = extractCommentsFromRawContent(rawSubmission.rawContent)

      // Filter out duplicates (comments already in detailedFeedback)
      const existingIds = new Set(
        comments
          .map((c) => c.id.replace('admin-comment-detailed-', ''))
          .filter((id) => id && id !== 'undefined')
      )

      rawContentComments.forEach((comment) => {
        // Defensive: Validate comment before processing
        if (!comment || !comment.id || existingIds.has(comment.id)) {
          return
        }

        try {
          comments.push({
            ...comment,
            id: `admin-comment-raw-${comment.id}`
          })
        } catch (error) {
          console.error(
            'convertAdminFeedbackToComments: Error adding rawContent comment',
            error,
            comment
          )
        }
      })
    }
  } catch (error) {
    console.error('convertAdminFeedbackToComments: Error processing rawContent', error)
  }

  // 3. Fallback to old structure processing (keep existing logic)
  if (comments.length === 0) {
    try {
      // Fallback: Look for feedback comments in all submissions (old structure)
      allSubmissions.forEach((submission: any, submissionIndex: number) => {
        // Defensive: Validate submission structure
        if (!submission || typeof submission !== 'object') {
          console.warn(
            `convertAdminFeedbackToComments: Invalid submission at index ${submissionIndex}`,
            submission
          )
          return
        }

        const feedback = submission.feedback
        if (
          !feedback ||
          !Array.isArray(feedback.knowledgePoints) ||
          feedback.knowledgePoints.length === 0
        ) {
          return
        }

        feedback.knowledgePoints.forEach((kp: any, index: number) => {
          // Defensive: Validate knowledge point structure
          if (!kp || typeof kp !== 'object') {
            return
          }

          if (!kp.feedback || typeof kp.feedback !== 'string' || !kp.feedback.trim()) {
            return
          }

          // Defensive: Sanitize feedback text
          const sanitizedFeedback = kp.feedback.trim().substring(0, 5000)
          const sanitizedSequenceOfText =
            typeof kp.sequenceOfText === 'string' ? kp.sequenceOfText.trim().substring(0, 1000) : ''

          try {
            comments.push({
              id: `admin-comment-${submission.id || submissionIndex}-${kp.id || index}`,
              type: 'comment',
              commentText: sanitizedFeedback,
              sequenceOfText: sanitizedSequenceOfText,
              knowledgePointId:
                typeof kp.id === 'string' || typeof kp.id === 'number' ? String(kp.id) : '',
              source: 1, // AI source
              children: [{ text: '' }]
            })
          } catch (error) {
            console.error(
              'convertAdminFeedbackToComments: Error adding fallback comment',
              error,
              kp
            )
          }
        })
      })

      // Also check root level feedback if available (old structure)
      if (
        rawSubmission.feedback?.knowledgePoints &&
        Array.isArray(rawSubmission.feedback.knowledgePoints)
      ) {
        rawSubmission.feedback.knowledgePoints.forEach((kp: any, index: number) => {
          // Defensive: Validate knowledge point structure
          if (!kp || typeof kp !== 'object') {
            return
          }

          if (!kp.feedback || typeof kp.feedback !== 'string' || !kp.feedback.trim()) {
            return
          }

          // Defensive: Sanitize feedback text
          const sanitizedFeedback = kp.feedback.trim().substring(0, 5000)
          const sanitizedSequenceOfText =
            typeof kp.sequenceOfText === 'string' ? kp.sequenceOfText.trim().substring(0, 1000) : ''

          try {
            comments.push({
              id: `admin-comment-root-${kp.id || index}`,
              type: 'comment',
              commentText: sanitizedFeedback,
              sequenceOfText: sanitizedSequenceOfText,
              knowledgePointId:
                typeof kp.id === 'string' || typeof kp.id === 'number' ? String(kp.id) : '',
              source: 1, // AI source
              children: [{ text: '' }]
            })
          } catch (error) {
            console.error(
              'convertAdminFeedbackToComments: Error adding root fallback comment',
              error,
              kp
            )
          }
        })
      }
    } catch (error) {
      console.error('convertAdminFeedbackToComments: Error in fallback processing', error)
    }
  }

  return comments
}

/**
 * Converts admin feedback data to FeedbackKnowledgePointDto array for AssessmentPanel
 * Now includes knowledge points from coach comments
 */
const extractFeedbackKnowledgePoints = (
  rawSubmission: any,
  availableKnowledgePoints: any[] = []
): FeedbackKnowledgePointDto[] => {
  // Defensive: Validate input parameters
  if (!rawSubmission || typeof rawSubmission !== 'object') {
    console.warn('extractFeedbackKnowledgePoints: Invalid rawSubmission provided', rawSubmission)
    return []
  }

  if (!Array.isArray(availableKnowledgePoints)) {
    console.warn(
      'extractFeedbackKnowledgePoints: availableKnowledgePoints is not an array',
      availableKnowledgePoints
    )
    availableKnowledgePoints = []
  }

  const submissionsOverview = rawSubmission.submissionsOverview || {}
  const allSubmissions = Array.isArray(submissionsOverview.allSubmissions)
    ? submissionsOverview.allSubmissions
    : []
  const feedbackPoints: FeedbackKnowledgePointDto[] = []
  const processedKnowledgePointIds = new Set<string | number>()

  // 1. Get structured feedback knowledge points (AI)
  try {
    if (
      rawSubmission.detailedFeedback?.feedbackKnowledgePoints &&
      Array.isArray(rawSubmission.detailedFeedback.feedbackKnowledgePoints)
    ) {
      rawSubmission.detailedFeedback.feedbackKnowledgePoints.forEach((kp: any, index: number) => {
        // Defensive: Validate knowledge point structure
        if (!kp || typeof kp !== 'object') {
          console.warn(
            `extractFeedbackKnowledgePoints: Invalid knowledge point at index ${index}`,
            kp
          )
          return
        }

        try {
          // Defensive: Create safe defaults and validate data
          const safeKnowledgePoint = {
            id: typeof kp.knowledgePoint?.id === 'number' ? kp.knowledgePoint.id : 0,
            code: typeof kp.knowledgePoint?.code === 'string' ? kp.knowledgePoint.code : '',
            knowledgePointName:
              typeof kp.knowledgePoint?.knowledgePointName === 'string'
                ? kp.knowledgePoint.knowledgePointName.substring(0, 500)
                : 'Knowledge Point',
            knowledgePointClassification: {
              id:
                typeof kp.knowledgePoint?.knowledgePointClassification?.id === 'number'
                  ? kp.knowledgePoint.knowledgePointClassification.id
                  : 0,
              code:
                typeof kp.knowledgePoint?.knowledgePointClassification?.code === 'string'
                  ? kp.knowledgePoint.knowledgePointClassification.code
                  : '',
              knowledgePointClassificationName:
                typeof kp.knowledgePoint?.knowledgePointClassification
                  ?.knowledgePointClassificationName === 'string'
                  ? kp.knowledgePoint.knowledgePointClassification.knowledgePointClassificationName.substring(
                      0,
                      500
                    )
                  : 'General',
              order:
                typeof kp.knowledgePoint?.knowledgePointClassification?.order === 'number'
                  ? kp.knowledgePoint.knowledgePointClassification.order
                  : 0
            },
            order: typeof kp.knowledgePoint?.order === 'number' ? kp.knowledgePoint.order : 0
          }

          const safeFeedbackType = {
            id: typeof kp.feedbackType?.id === 'number' ? kp.feedbackType.id : 0,
            code: typeof kp.feedbackType?.code === 'string' ? kp.feedbackType.code : 'STRENGTH',
            feedbackType:
              typeof kp.feedbackType?.feedbackType === 'string'
                ? kp.feedbackType.feedbackType
                : 'STRENGTH'
          }

          const safeFeedbackSource = {
            id:
              typeof kp.feedbackKnowledgePointSource?.id === 'number'
                ? kp.feedbackKnowledgePointSource.id
                : 1,
            code:
              typeof kp.feedbackKnowledgePointSource?.code === 'string'
                ? kp.feedbackKnowledgePointSource.code
                : 'AI',
            feedbackKnowledgePointSource:
              typeof kp.feedbackKnowledgePointSource?.feedbackKnowledgePointSource === 'string'
                ? kp.feedbackKnowledgePointSource.feedbackKnowledgePointSource
                : 'AI'
          }

          const safeFeedback = typeof kp.feedback === 'string' ? kp.feedback.substring(0, 5000) : ''
          const safeSequenceOfText =
            typeof kp.sequenceOfText === 'string' ? kp.sequenceOfText.substring(0, 1000) : ''

          feedbackPoints.push({
            id: typeof kp.id === 'number' ? kp.id : index,
            knowledgePoint: safeKnowledgePoint,
            feedbackType: safeFeedbackType,
            feedbackKnowledgePointSource: safeFeedbackSource,
            feedback: safeFeedback,
            sequenceOfText: safeSequenceOfText,
            paragraphNumber: typeof kp.paragraphNumber === 'number' ? kp.paragraphNumber : 0,
            grade: typeof kp.grade === 'number' ? kp.grade : 0
          })

          // Track processed knowledge point IDs safely
          if (safeKnowledgePoint.id) {
            processedKnowledgePointIds.add(safeKnowledgePoint.id)
          }
        } catch (error) {
          console.error(
            `extractFeedbackKnowledgePoints: Error processing knowledge point at index ${index}`,
            error,
            kp
          )
        }
      })
    }
  } catch (error) {
    console.error('extractFeedbackKnowledgePoints: Error processing detailedFeedback', error)
  }

  // 2. Extract knowledge points from coach comments in rawContent
  const extractCommentsFromRawContent = (nodes: any[], depth = 0): any[] => {
    // Defensive: Prevent infinite recursion
    if (depth > 10) {
      console.warn(
        'extractCommentsFromRawContent: Maximum recursion depth reached in knowledge points extraction'
      )
      return []
    }

    // Defensive: Validate nodes parameter
    if (!Array.isArray(nodes)) {
      return []
    }

    try {
      return nodes.flatMap((node) => {
        // Defensive: Validate node structure
        if (!node || typeof node !== 'object') {
          return []
        }

        if (
          node.type === 'comment' &&
          typeof node.commentText === 'string' &&
          node.commentText.trim() &&
          (typeof node.knowledgePointId === 'string' || typeof node.knowledgePointId === 'number')
        ) {
          const childComments = Array.isArray(node.children)
            ? extractCommentsFromRawContent(node.children, depth + 1)
            : []
          return [node, ...childComments]
        }

        if (Array.isArray(node.children)) {
          return extractCommentsFromRawContent(node.children, depth + 1)
        }

        return []
      })
    } catch (error) {
      console.error(
        'extractCommentsFromRawContent: Error processing nodes in knowledge points extraction',
        error,
        nodes
      )
      return []
    }
  }

  try {
    if (rawSubmission.rawContent && Array.isArray(rawSubmission.rawContent)) {
      const rawContentComments = extractCommentsFromRawContent(rawSubmission.rawContent)

      rawContentComments.forEach((comment, commentIndex) => {
        // Defensive: Validate comment structure
        if (!comment || typeof comment !== 'object') {
          return
        }

        const knowledgePointId = comment.knowledgePointId

        // Skip if already processed or no knowledge point ID
        if (!knowledgePointId || processedKnowledgePointIds.has(knowledgePointId)) {
          return
        }

        try {
          // Find the knowledge point in available knowledge points with defensive checks
          const knowledgePoint = availableKnowledgePoints.find((kp) => {
            if (!kp || typeof kp !== 'object') return false

            const kpId =
              typeof kp.id === 'string' || typeof kp.id === 'number' ? String(kp.id) : null
            const commentKpId =
              typeof knowledgePointId === 'string' || typeof knowledgePointId === 'number'
                ? String(knowledgePointId)
                : null

            return kpId && commentKpId && kpId === commentKpId
          })

          if (knowledgePoint) {
            // Defensive: Sanitize and validate knowledge point data
            const safeKnowledgePoint = {
              id: typeof knowledgePoint.id === 'number' ? knowledgePoint.id : 0,
              code: typeof knowledgePoint.code === 'string' ? knowledgePoint.code : '',
              knowledgePointName:
                typeof knowledgePoint.knowledgePointName === 'string'
                  ? knowledgePoint.knowledgePointName.substring(0, 500)
                  : 'Knowledge Point',
              knowledgePointClassification:
                knowledgePoint.knowledgePointClassification &&
                typeof knowledgePoint.knowledgePointClassification === 'object'
                  ? {
                      id:
                        typeof knowledgePoint.knowledgePointClassification.id === 'number'
                          ? knowledgePoint.knowledgePointClassification.id
                          : 0,
                      code:
                        typeof knowledgePoint.knowledgePointClassification.code === 'string'
                          ? knowledgePoint.knowledgePointClassification.code
                          : '',
                      knowledgePointClassificationName:
                        typeof knowledgePoint.knowledgePointClassification
                          .knowledgePointClassificationName === 'string'
                          ? knowledgePoint.knowledgePointClassification.knowledgePointClassificationName.substring(
                              0,
                              500
                            )
                          : 'General',
                      order:
                        typeof knowledgePoint.knowledgePointClassification.order === 'number'
                          ? knowledgePoint.knowledgePointClassification.order
                          : 0
                    }
                  : {
                      id: 0,
                      code: '',
                      knowledgePointClassificationName: 'General',
                      order: 0
                    },
              order: typeof knowledgePoint.order === 'number' ? knowledgePoint.order : 0
            }

            // Defensive: Sanitize comment text
            const sanitizedCommentText =
              typeof comment.commentText === 'string'
                ? comment.commentText.trim().substring(0, 5000)
                : ''
            const sanitizedSequenceOfText =
              typeof comment.sequenceOfText === 'string'
                ? comment.sequenceOfText.trim().substring(0, 1000)
                : ''

            // Generate safe ID
            const safeId = (() => {
              if (typeof comment.id === 'number') return comment.id
              if (typeof comment.id === 'string') {
                const numericId = parseInt(comment.id.replace(/\D/g, ''), 10)
                return isNaN(numericId)
                  ? Math.floor(Math.random() * 10000) + commentIndex
                  : numericId
              }
              return Math.floor(Math.random() * 10000) + commentIndex
            })()

            feedbackPoints.push({
              id: safeId,
              knowledgePoint: safeKnowledgePoint,
              feedbackType: {
                id: 3,
                code: 'COACH_FEEDBACK',
                feedbackType: 'COACH_FEEDBACK' // New type for coach feedback
              },
              feedbackKnowledgePointSource: {
                id: 2,
                code: 'COACH',
                feedbackKnowledgePointSource: 'COACH'
              },
              feedback: sanitizedCommentText,
              sequenceOfText: sanitizedSequenceOfText,
              paragraphNumber: 0,
              grade: 5 // Default neutral grade for coach comments
            })

            processedKnowledgePointIds.add(knowledgePointId)
          }
        } catch (error) {
          console.error(
            `extractFeedbackKnowledgePoints: Error processing coach comment at index ${commentIndex}`,
            error,
            comment
          )
        }
      })
    }
  } catch (error) {
    console.error(
      'extractFeedbackKnowledgePoints: Error processing rawContent for coach comments',
      error
    )
  }

  // 3. Fallback processing if no structured feedback found
  if (feedbackPoints.length === 0) {
    // Fallback: Look for feedback knowledge points in all submissions (old structure)
    allSubmissions.forEach((submission: any) => {
      const feedback = submission.feedback
      if (!feedback?.knowledgePoints?.length) return

      feedback.knowledgePoints.forEach((kp: any) => {
        if (!kp.feedback?.trim()) return

        feedbackPoints.push({
          id: kp.id || 0,
          knowledgePoint: {
            id: kp.knowledgePoint?.id || 0,
            code: kp.knowledgePoint?.code || '',
            knowledgePointName: kp.knowledgePoint?.knowledgePointName || 'Knowledge Point',
            knowledgePointClassification: kp.knowledgePoint?.knowledgePointClassification || {
              id: 0,
              knowledgePointClassificationName: 'General',
              order: 0
            },
            order: kp.knowledgePoint?.order || 0
          },
          feedbackType: kp.feedbackType || { id: 0, feedbackType: 'STRENGTH' },
          feedbackKnowledgePointSource: kp.feedbackKnowledgePointSource || {
            id: 1,
            feedbackKnowledgePointSource: 'AI'
          },
          feedback: kp.feedback,
          sequenceOfText: kp.sequenceOfText || '',
          paragraphNumber: kp.paragraphNumber || 0,
          grade: kp.grade || 0
        })
      })
    })

    // Also check root level feedback if available (old structure)
    if (rawSubmission.feedback?.knowledgePoints?.length) {
      rawSubmission.feedback.knowledgePoints.forEach((kp: any) => {
        if (!kp.feedback?.trim()) return

        feedbackPoints.push({
          id: kp.id || 0,
          knowledgePoint: {
            id: kp.knowledgePoint?.id || 0,
            code: kp.knowledgePoint?.code || '',
            knowledgePointName: kp.knowledgePoint?.knowledgePointName || 'Knowledge Point',
            knowledgePointClassification: kp.knowledgePoint?.knowledgePointClassification || {
              id: 0,
              knowledgePointClassificationName: 'General',
              order: 0
            },
            order: kp.knowledgePoint?.order || 0
          },
          feedbackType: kp.feedbackType || { id: 0, feedbackType: 'STRENGTH' },
          feedbackKnowledgePointSource: kp.feedbackKnowledgePointSource || {
            id: 1,
            feedbackKnowledgePointSource: 'AI'
          },
          feedback: kp.feedback,
          sequenceOfText: kp.sequenceOfText || '',
          paragraphNumber: kp.paragraphNumber || 0,
          grade: kp.grade || 0
        })
      })
    }
  }

  return feedbackPoints
}

/**
 * Component that initializes comments data for admin view
 */
const AdminCommentsInitializer: React.FC<{ rawSubmission: any }> = ({ rawSubmission }) => {
  const { updateCommentsData } = useCommentsContext()

  useEffect(() => {
    const comments = convertAdminFeedbackToComments(rawSubmission)
    if (comments.length > 0) {
      updateCommentsData({ comments })
    }
  }, [rawSubmission, updateCommentsData])

  return null
}

// =============================================================================
// ADMIN DRAFT VIEW COMPONENT
// =============================================================================

/**
 * Shows only the draft content for admin viewing - clean student content without feedback
 * This is what the student actually wrote, without any highlighting or feedback panels
 */
const AdminDraftOnlyView: React.FC<{
  data: any
  knowledgePoints: any[]
}> = ({ data, knowledgePoints }) => {
  const { dialogData: _dialogData } = useDialogContext<AssignmentsData>()

  // Convert content to Slate.js format for consistent TextEditor usage
  const draftContent = data?.autosaveContent
  const editorInitialValue: Descendant[] = draftContent
    ? (ensureValidContent(draftContent) as Descendant[])
    : [{ type: 'paragraph', children: [{ text: '' }] }]

  return (
    <CommentsProvider knowledgePoints={knowledgePoints}>
      <div className="h-full flex flex-col max-w-full overflow-hidden">
        {/* Student's Draft Content - Clean, No Feedback */}
        <Card className="flex-1 min-h-0 flex flex-col">
          <CardContent className="p-6 flex-1 min-h-0 flex flex-col">
            <div className="flex-1 min-h-0">
              {draftContent ? (
                <EducationalRichTextEditor
                  initialValue={editorInitialValue}
                  mode="readOnly"
                  editorClassName="h-full"
                />
              ) : (
                <div className="text-muted-foreground italic p-4 h-full flex items-center justify-center">
                  No content submitted yet.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </CommentsProvider>
  )
}

// =============================================================================
// ADMIN WORKSHEET COMPONENTS
// =============================================================================

/**
 * Shows only the worksheet documents for admin viewing - displays student uploaded files
 * This is what the student actually submitted as documents, without any feedback overlays
 */
const AdminWorksheetDraftView: React.FC<{
  data: any
  rawSubmission: any
  knowledgePoints: any[]
}> = ({ data, rawSubmission, knowledgePoints }) => {
  const { dialogData: _dialogData } = useDialogContext<AssignmentsData>()
  const documents = rawSubmission?.documents || data?.documents || []
  const submissionAt = rawSubmission?.submissionAt || data?.submissionAt

  return (
    <CommentsProvider knowledgePoints={knowledgePoints}>
      <div className="h-full flex flex-col max-w-full overflow-hidden">
        {/* Student's Document Submissions */}
        <Card className="flex-1 min-h-0 flex flex-col">
          <CardContent className="p-6 flex-1 min-h-0 flex flex-col">
            <div className="flex-1 min-h-0">
              {documents.length > 0 ? (
                <div className="space-y-4">
                  <ReadingMaterials
                    documents={documents}
                    title={
                      submissionAt
                        ? `Student submission: ${format(new Date(submissionAt), 'MMMM d, yyyy h:mm a')}`
                        : 'Student submitted documents'
                    }
                    titleVariant="large"
                    icon={<WordIcon className="h-8 w-8" />}
                  />
                </div>
              ) : (
                <div className="text-muted-foreground italic p-4 h-full flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <FileText className="h-12 w-12 mx-auto text-gray-400" />
                    <p>No documents submitted yet.</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </CommentsProvider>
  )
}

/**
 * Shows worksheet feedback content for admin viewing with proper height filling,
 * includes both student documents (left) and feedback panel (right)
 */
const AdminWorksheetFeedbackView: React.FC<{
  data: any
  rawSubmission: any
  sortedSubmissions?: any[]
  knowledgePoints: any[]
}> = ({ data, rawSubmission, sortedSubmissions, knowledgePoints }) => {
  const { dialogData: _dialogData } = useDialogContext<AssignmentsData>()

  // Use enhanced backend data - backend now includes complete knowledge point details
  // Both AI and coach comments are processed with full knowledge point lookups
  const enrichedData = {
    ...data,
    feedbackKnowledgePoints:
      rawSubmission.detailedFeedback?.feedbackKnowledgePoints || data.feedbackKnowledgePoints || [],
    comments: rawSubmission.detailedFeedback?.comments || data.comments || []
  }

  // For feedback submissions, we need to find the original student documents
  // from the corresponding draft submission, plus the coach feedback documents
  let studentDocuments = rawSubmission?.documents || data?.documents || []
  let studentSubmissionAt = rawSubmission?.submissionAt || data?.submissionAt

  // If this is a feedback submission and we don't have student documents,
  // look for them in the sortedSubmissions data from the same round
  if (
    (!studentDocuments || studentDocuments.length === 0) &&
    sortedSubmissions &&
    sortedSubmissions.length > 0
  ) {
    const currentRound = data?.submissionRound || rawSubmission?.submissionRound || 1
    const draftSubmission = sortedSubmissions.find(
      (sub: any) => sub.submissionRound === currentRound && sub.submissionType?.includes('DRAFT')
    )
    if (draftSubmission) {
      studentDocuments = draftSubmission.documents || []
      studentSubmissionAt = draftSubmission.submissionAt
    }
  }

  // Get feedback documents if available (coach feedback on worksheet)
  const feedbackDocuments = data?.feedbackDocuments || []
  const feedbackAt = data?.feedbackAt

  return (
    <CommentsProvider knowledgePoints={knowledgePoints}>
      <AdminCommentsInitializer rawSubmission={rawSubmission} />
      <div className="h-full flex flex-col">
        <ResizablePanelGroup direction="horizontal" className="h-full flex-1">
          <ResizablePanel defaultSize={60} minSize={35}>
            <div className="space-y-4 h-full flex flex-col p-4">
              {/* Student Documents */}
              {studentDocuments.length > 0 && (
                <Card className="flex-none">
                  <CardContent className="p-4">
                    <ReadingMaterials
                      documents={studentDocuments}
                      title={
                        studentSubmissionAt
                          ? `Student submission: ${format(new Date(studentSubmissionAt), 'MMMM d, yyyy h:mm a')}`
                          : 'Student submitted documents'
                      }
                      titleVariant="large"
                      icon={<WordIcon className="h-8 w-8" />}
                    />
                  </CardContent>
                </Card>
              )}

              {/* Coach Feedback Documents */}
              {feedbackDocuments.length > 0 && (
                <Card className="flex-none">
                  <CardContent className="p-4">
                    <ReadingMaterials
                      documents={feedbackDocuments}
                      title={
                        feedbackAt
                          ? `Coach feedback: ${format(new Date(feedbackAt), 'MMMM d, yyyy h:mm a')}`
                          : 'Coach feedback documents'
                      }
                      titleVariant="large"
                      icon={<FileText className="h-8 w-8" />}
                    />
                  </CardContent>
                </Card>
              )}

              {/* No Content State */}
              {studentDocuments.length === 0 && feedbackDocuments.length === 0 && (
                <Card className="flex-1 flex items-center justify-center">
                  <CardContent className="p-6 text-center">
                    <FileText className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                    <p className="text-muted-foreground">
                      No documents available for this submission.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle className="w-4" />
          <ResizablePanel defaultSize={40} minSize={25}>
            <AssessmentPanel data={enrichedData} isFeedback={true} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </CommentsProvider>
  )
}

/**
 * Shows essay feedback content for admin viewing with proper height filling,
 * includes both feedback content (left) and report panel (right)
 */
const AdminFeedbackView: React.FC<{
  data: any
  rawSubmission: any
  knowledgePoints: any[]
}> = ({ data, rawSubmission, knowledgePoints }) => {
  const { dialogData: _dialogData } = useDialogContext<AssignmentsData>()
  const _contentRef = React.useRef<HTMLDivElement>(null)

  // Use the same data processing as the original feedback view
  const {
    editorInitialValue,
    plagiarized,
    assignmentInstructions: _assignmentInstructions
  } = useFeedbackView(data)

  // Extract feedback knowledge points from admin data and merge with existing data
  const feedbackKnowledgePoints = extractFeedbackKnowledgePoints(rawSubmission, knowledgePoints)

  // Grades transformation is now handled at parent level in EnhancedContentViewInner
  const enhancedData = {
    ...data,
    knowledgePoints
  }

  // Extract all submissions for turnaround calculation
  // const allSubmissions = rawSubmission?.allSubmissions || []

  return (
    <CommentsProvider knowledgePoints={knowledgePoints}>
      <AdminCommentsInitializer rawSubmission={rawSubmission} />
      <div className="h-full flex flex-col">
        <ResizablePanelGroup direction="horizontal" className="h-full flex-1">
          <ResizablePanel defaultSize={60} minSize={35}>
            <div className="space-y-4 h-full flex flex-col">
              {/* Feedback Content Display */}
              <Card className="flex-1 min-w-0">
                <CardContent className="p-6">
                  <ScrollArea className="h-full">
                    <div className="space-y-4">
                      {plagiarized && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                          <p className="text-sm text-red-700">
                            ⚠️ This submission has been flagged for plagiarism review.
                          </p>
                        </div>
                      )}
                      {editorInitialValue ? (
                        <EducationalRichTextEditor
                          initialValue={editorInitialValue}
                          mode="readOnly"
                          initialAIComments={feedbackKnowledgePoints}
                          editorClassName={plagiarized ? 'bg-gray-100' : ''}
                        />
                      ) : (
                        <div className="text-muted-foreground italic">
                          No content submitted yet.
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle className="w-4" />
          <ResizablePanel defaultSize={40} minSize={25}>
            <AssessmentPanel data={enhancedData} isFeedback={true} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </CommentsProvider>
  )
}

// =============================================================================
// SUBMISSION CONTENT COMPONENT
// =============================================================================

/**
 * Displays the main content of a submission with appropriate rendering based on
 * submission type and available data (enhanced vs simplified view).
 *
 * @param isDraft - Whether this is a draft submission
 * @param isFeedback - Whether this is a feedback submission
 * @param rawSubmission - Raw submission data
 * @param assignmentData - Assignment context data
 * @param data - Processed submission DTO
 * @returns Content display component
 */
export const SubmissionContent: React.FC<SubmissionContentProps> = ({
  isDraft,
  rawSubmission,
  assignmentData,
  data,
  sortedSubmissions
}) => {
  // const contentTitle = getContentTitle(isDraft, isFeedback)

  return (
    <EnhancedContentView
      isDraft={isDraft}
      rawSubmission={rawSubmission}
      assignmentData={assignmentData}
      data={data}
      sortedSubmissions={sortedSubmissions}
    />
  )
}

// =============================================================================
// CONTENT VIEW COMPONENTS
// =============================================================================

interface EnhancedContentViewProps {
  isDraft: boolean
  rawSubmission: any
  assignmentData: any
  data: any
  sortedSubmissions?: any[]
}

/**
 * Renders the enhanced interactive view with highlighting and feedback
 */
const EnhancedContentView: React.FC<EnhancedContentViewProps> = ({
  isDraft,
  rawSubmission,
  assignmentData,
  data,
  sortedSubmissions
}) => {
  // Use clean backend data for knowledge points (preferred) or fallback to extraction
  const knowledgePoints =
    assignmentData.availableKnowledgePoints ||
    rawSubmission.detailedFeedback?.feedbackKnowledgePoints?.map((kp: any) => kp.knowledgePoint) ||
    rawSubmission.knowledgePoints ||
    []

  // Use enhanced backend data - backend now includes complete knowledge point details
  // Both AI and coach comments are processed with full knowledge point lookups
  const enrichedData = {
    ...data,
    feedbackKnowledgePoints:
      rawSubmission.detailedFeedback?.feedbackKnowledgePoints || data.feedbackKnowledgePoints || [],
    comments: rawSubmission.detailedFeedback?.comments || data.comments || []
  }

  return (
    <>
      <DialogProvider
        initialDialogData={{
          id:
            assignmentData.resource?.data?.assignmentId ||
            assignmentData.assignmentId ||
            rawSubmission.assignmentId,
          assignmentInstructions:
            assignmentData.resource?.data?.assignmentInstructions ||
            assignmentData.assignmentInstructions ||
            '',
          assignmentName:
            assignmentData.resource?.data?.assignmentName ||
            assignmentData.assignmentName ||
            'Assignment',
          classTopic: assignmentData.resource?.data?.classTopic || assignmentData.classTopic,
          class: assignmentData.resource?.data?.class || assignmentData.class,
          classDocuments:
            assignmentData.resource?.data?.classDocuments || assignmentData.classDocuments || [],
          classTopicDocuments:
            assignmentData.resource?.data?.classTopicDocuments ||
            assignmentData.classTopicDocuments ||
            [],
          documents: assignmentData.resource?.data?.documents || assignmentData.documents || [],
          mergedGlobalKnowledgePoints: knowledgePoints,
          globalKnowledgePoints:
            assignmentData.resource?.data?.knowledgePointsGroups ||
            assignmentData.knowledgePointsGroups ||
            [],
          assignmentStatus:
            assignmentData.resource?.data?.assignmentStatus || assignmentData.assignmentStatus,
          isParentScope: false
        }}
      >
        <FormDataProvider>
          <EnhancedContentViewInner
            isDraft={isDraft}
            enrichedData={enrichedData}
            rawSubmission={rawSubmission}
            assignmentData={assignmentData}
            sortedSubmissions={sortedSubmissions}
            knowledgePoints={knowledgePoints}
          />
        </FormDataProvider>
      </DialogProvider>
    </>
  )
}

/**
 * Inner component that has access to DialogContext for rendering decision
 */
const EnhancedContentViewInner: React.FC<{
  isDraft: boolean
  enrichedData: any
  rawSubmission: any
  assignmentData: any
  sortedSubmissions?: any[]
  knowledgePoints: any[]
}> = ({
  isDraft,
  enrichedData,
  rawSubmission,
  assignmentData,
  sortedSubmissions,
  knowledgePoints
}) => {
  const { dialogData: _dialogData } = useDialogContext<AssignmentsData>()

  // Transform grades from rawSubmission.feedback.grades to feedbackGrades format for GradesTab
  // This needs to happen for BOTH worksheet and essay assignments

  const transformedGrades =
    rawSubmission?.feedback?.grades?.map((grade: any) => ({
      id: grade.id,
      grade: grade.grade,
      rubricType: {
        id: grade.id,
        rubricType: grade.rubricType,
        maxGrade: grade.maxGrade,
        totalGrade:
          grade.rubricType.toLowerCase().includes('total') ||
          grade.rubricType.toLowerCase().includes('overall')
      },
      feedback: grade.feedback
    })) || []

  // Add transformed grades to enriched data for both worksheet and essay views
  const finalEnrichedData = {
    ...enrichedData,
    feedbackGrades: transformedGrades
  }

  // Detect assignment type to determine rendering approach
  const assignmentType = detectAssignmentType(assignmentData)
  const isWorksheet = isDocumentBasedAssignment(assignmentType)
  const isVideo = isVideoAssignment(assignmentType)

  if (isVideo) {
    console.log('🎥 Rendering video assignment components:', {
      isDraft,
      assignmentData,
      rawSubmission: {
        id: rawSubmission.id,
        submissionType: rawSubmission.submissionType
      }
    })

    // Import video components dynamically to avoid circular dependencies
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { AdminVideoDraftView } = require('./admin-video-draft-view')
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { AdminVideoFeedbackView } = require('./admin-video-feedback-view')

    if (isDraft) {
      return (
        <AdminVideoDraftView
          data={finalEnrichedData}
          rawSubmission={rawSubmission}
          knowledgePoints={knowledgePoints}
          assignmentData={assignmentData}
        />
      )
    } else {
      return (
        <AdminVideoFeedbackView
          data={finalEnrichedData}
          rawSubmission={rawSubmission}
          knowledgePoints={knowledgePoints}
          sortedSubmissions={sortedSubmissions}
          assignmentData={assignmentData}
        />
      )
    }
  }

  if (isDraft) {
    return isWorksheet ? (
      <AdminWorksheetDraftView
        data={finalEnrichedData}
        rawSubmission={rawSubmission}
        knowledgePoints={knowledgePoints}
      />
    ) : (
      <CommentsProvider knowledgePoints={knowledgePoints}>
        <AdminDraftOnlyView data={finalEnrichedData} knowledgePoints={knowledgePoints} />
      </CommentsProvider>
    )
  } else {
    return isWorksheet ? (
      <AdminWorksheetFeedbackView
        data={finalEnrichedData}
        rawSubmission={rawSubmission}
        sortedSubmissions={sortedSubmissions}
        knowledgePoints={knowledgePoints}
      />
    ) : (
      <AdminFeedbackView
        data={finalEnrichedData}
        rawSubmission={rawSubmission}
        knowledgePoints={knowledgePoints}
      />
    )
  }
}
