import { FilterDefinition } from '@/components/common/filters/types'

export const FILTER_DEFINITION: FilterDefinition[] = [
  {
    group: {
      group_1: 0
    },
    label: 'Due date',
    type: 'dateRange',
    id: 'dueDate'
  },
  {
    id: 'assignmentType',
    group: {
      group_2: 0
    },
    label: 'Assignment Type',
    type: 'checkbox'
  },
  {
    id: 'assignmentStatus',
    group: {
      group_2: 0
    },
    label: 'Assignment Status',
    type: 'checkbox'
  },
  {
    id: 'assignmentProgress',
    group: {
      group_2: 0
    },
    label: 'Assignment Progress',
    type: 'checkbox'
  }
] as const
