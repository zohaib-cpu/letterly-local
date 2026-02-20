import { FilterDefinition } from '@/components/common/filters/types'

export const TABS_IDS = {
  KP_CLASSIFICATIONS: 'knowledge-point-classifications',
  KP: 'knowledge-points',
  KP_OWNERS: 'knowledge-points-owners'
} as const

export type TabId = (typeof TABS_IDS)[keyof typeof TABS_IDS]

export const FILTERS_DEFINITION: Partial<Record<TabId, FilterDefinition[]>> = {
  [TABS_IDS.KP]: [
    {
      id: 'knowledgePointClassificationId',
      label: 'Classification',
      type: 'multiselect'
    }
  ],
  [TABS_IDS.KP_OWNERS]: [
    {
      id: 'knowledgePointClassificationId',
      label: 'Classification',
      type: 'multiselect'
    },
    {
      id: 'classId',
      label: 'Classes',
      type: 'multiselect'
    },
    {
      id: 'classTopicId',
      label: 'Lessons',
      type: 'multiselect'
    },
    {
      id: 'assignmentId',
      label: 'Assignments',
      type: 'multiselect'
    }
  ]
}
