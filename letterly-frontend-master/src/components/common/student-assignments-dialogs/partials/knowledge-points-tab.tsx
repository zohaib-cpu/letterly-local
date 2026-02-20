import { FeedbackKnowledgePointDto } from '@/services/LetterlyApi'
import { processFeedback } from '../utils/processFeedback'
import { processAdminFeedback } from '../utils/processAdminFeedback'
import Tags from '@/components/common/form/dialog-form/partials/tags'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../types'
import { useScope } from '@/hooks/useScope'
import React from 'react'

// Debug context fallback - student dialogs don't show debug info
function useDebugContextSafe() {
  // Student dialogs are not part of admin modal, so debug is always hidden
  return { isDebugVisible: false }
}

interface KnowledgePointsTabProps {
  feedbackKnowledgePoints?: FeedbackKnowledgePointDto[]
}

export const KnowledgePointsTab: React.FC<KnowledgePointsTabProps> = ({
  feedbackKnowledgePoints
}) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { isAdminScope, isCoachScope, isLetterlyAdministratorScope, isSuperAdministratorScope } =
    useScope()
  const { isDebugVisible } = useDebugContextSafe()

  // Determine if we're in evaluator mode (admin/coach) vs student mode
  const isEvaluatorMode =
    isAdminScope || isCoachScope || isLetterlyAdministratorScope || isSuperAdministratorScope

  // Context-appropriate labels
  const labels = {
    strong: isEvaluatorMode ? "Student's strengths:" : 'Skills you excelled in:',
    weak: isEvaluatorMode ? 'Areas for improvement:' : 'Skills to work on:'
  }

  // Use admin-specific processing for admin users to show all knowledge points
  // Use regular processing for students to maintain existing behavior
  const processedFeedback =
    isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope
      ? processAdminFeedback(feedbackKnowledgePoints, dialogData.globalKnowledgePoints)
      : processFeedback(feedbackKnowledgePoints, dialogData.globalKnowledgePoints)

  const renderFeedbackSection = (
    title: string,
    data: typeof processedFeedback.strong | typeof processedFeedback.weak,
    isStrengthsSection: boolean = false
  ) => {
    if (Object.keys(data).length === 0) return null

    const sectionIcon = isStrengthsSection ? '✅' : '💡'
    const sectionBgColor = isStrengthsSection ? 'bg-green-50' : 'bg-blue-50'
    const sectionBorderColor = isStrengthsSection ? 'border-green-200' : 'border-blue-200'
    const sectionTextColor = isStrengthsSection ? 'text-green-800' : 'text-blue-800'

    return (
      <div className={`rounded-lg border ${sectionBorderColor} ${sectionBgColor} p-4 space-y-4`}>
        <div className="flex items-center gap-2">
          <span className="text-lg">{sectionIcon}</span>
          <h3 className={`text-sm font-semibold ${sectionTextColor}`}>{title}</h3>
        </div>
        <div className="space-y-4">
          {Object.entries(data).map(([classificationCode, classificationData]) => (
            <div key={classificationCode} className="space-y-2">
              <p className="text-sm font-semibold text-gray-700 pl-2 border-l-2 border-gray-300">
                {classificationData.name}
              </p>
              <div className="ml-4">
                <Tags
                  title=""
                  items={classificationData.feedbacks.map((feedback) => ({
                    knowledgePointName: feedback.knowledgePoint.knowledgePointName
                  }))}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mt-6 space-y-4">
      {/* 🔍 DEBUG: KnowledgePointsTab Processing */}
      {isDebugVisible && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded text-xs">
          <div className="font-semibold text-blue-800 mb-2">
            🔍 DEBUG: KnowledgePointsTab Processing
          </div>
          <div className="space-y-1 text-blue-700">
            <div>
              <strong>Input feedbackKnowledgePoints:</strong> {feedbackKnowledgePoints?.length || 0}{' '}
              items
            </div>
            <div>
              <strong>Global knowledge points:</strong>{' '}
              {Object.keys(dialogData.globalKnowledgePoints || {}).length || 0} items
            </div>
            <div>
              <strong>Processed strong skills:</strong>{' '}
              {Object.keys(processedFeedback.strong).length} categories
            </div>
            <div>
              <strong>Processed weak skills:</strong> {Object.keys(processedFeedback.weak).length}{' '}
              categories
            </div>
            <div>
              <strong>Strong categories:</strong>{' '}
              {Object.keys(processedFeedback.strong).join(', ') || 'None'}
            </div>
            <div>
              <strong>Weak categories:</strong>{' '}
              {Object.keys(processedFeedback.weak).join(', ') || 'None'}
            </div>
            <div>
              <strong>User Mode:</strong> {isEvaluatorMode ? 'Evaluator (Admin/Coach)' : 'Student'}
            </div>
            <div>
              <strong>Strong Skills Label:</strong> &quot;{labels.strong}&quot;
            </div>
            <div>
              <strong>Weak Skills Label:</strong> &quot;{labels.weak}&quot;
            </div>
          </div>
        </div>
      )}

      {feedbackKnowledgePoints && feedbackKnowledgePoints.length > 0 && (
        <React.Fragment>
          {renderFeedbackSection(labels.strong, processedFeedback.strong, true)}
          {renderFeedbackSection(labels.weak, processedFeedback.weak, false)}
        </React.Fragment>
      )}

      {(!feedbackKnowledgePoints || feedbackKnowledgePoints.length === 0) && (
        <div
          className="p-6 bg-gray-50 border border-gray-200 rounded-lg text-center"
          data-testid="knowledge-points-tab-no-data"
        >
          <div className="text-gray-500 font-medium">No Knowledge Points Available</div>
          <div className="text-gray-400 text-sm mt-1">
            Knowledge points will appear here once feedback is provided
          </div>
        </div>
      )}
    </div>
  )
}
