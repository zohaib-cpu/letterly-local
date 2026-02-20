import {
  AssignmentDetailsDto,
  AssignmentDto,
  KnowledgePointDto,
  KnowledgePointGroupedDto
} from '@/services/LetterlyApi'

export interface AssignmentsData extends AssignmentDto, AssignmentDetailsDto {
  knowledgePointsDataFetched: boolean
  assignmentDataFetched: boolean
  globalKnowledgePoints: KnowledgePointGroupedDto
  mergedGlobalKnowledgePoints: KnowledgePointDto[]
  isParentScope: boolean
  parentHeaders: any
}

export interface VideoAssignmentsData extends AssignmentsData {
  recordedVideo?: Blob | null
  videoDuration?: number
}
