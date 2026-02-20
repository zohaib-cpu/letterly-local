import { FilterDefinition } from '@/components/common/filters/types'

export const FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'programIds',
    label: 'Program',
    type: 'multiselect',
    group: { 'first-group': 0 }
  },
  {
    id: 'courseIds',
    label: 'Course',
    type: 'multiselect',
    group: { 'first-group': 0 }
  },
  {
    id: 'classIds',
    label: 'Class',
    type: 'multiselect',
    group: { 'first-group': 0 }
  },
  {
    id: 'coachIds',
    label: 'Coach',
    type: 'multiselect',
    group: { 'first-group': 0 }
  },
  {
    id: 'userLinkStatus',
    label: 'Account Status',
    type: 'checkbox',
    group: { 'second-group': 0 }
  },
  {
    id: 'assignmentStatusIds',
    label: 'Assignment Status',
    type: 'checkbox',
    group: { 'second-group': 0 }
  }
] as const
