import { AssignmentDto, FeedbackKnowledgePointDto, KnowledgePointDto } from '@/services/LetterlyApi'

export type RetryOption = 'clearAll' | 'preserveCoach'

export interface RetryFlags {
  clearAll: boolean
  preserveCoach: boolean
}

export const FEEDBACK_SOURCE_IDS = {
  AI: 1,
  COACH: 2
} as const

export interface AssignmentsData extends AssignmentDto {
  mergedGlobalKnowledgePoints: KnowledgePointDto[]
  isAIReprocessing?: boolean
  retryOption?: RetryOption
  retryFlags?: RetryFlags
  retryResult?: FeedbackKnowledgePointDto[]
}

export interface KnowledgePointScores {
  grade: number
  knowledgePointId: number
  feedbackKnowledgePointSource?: number
}

export interface KnowledgePointFeedback {
  feedback: string
  knowledgePoint: number
  sequenceOfText?: string
  feedbackKnowledgePointSource: number
}

export interface KnowledgePointsMap {
  [key: string]: KnowledgePointFeedback
}

export interface KnowledgePointScoreField {
  knowledgePointId: string
  grade: number
  feedbackKnowledgePointSource: number
  isNew?: boolean
}

export interface GroupedScores {
  [key: string]: {
    [key: string]: KnowledgePointScoreField[]
  }
}

export interface KnowledgePointScoreListProps {
  isClosed: boolean
}

export interface KnowledgePointScoreProps {
  initialKnowledgePointId: string
  initialGrade: number
  onSave: (oldKnowledgePointId: string, newKnowledgePointId: string, grade: number) => void
  onDelete: () => void
  availableKnowledgePoints: KnowledgePointDto[]
  initialEditState: boolean
  readonly: boolean
}
