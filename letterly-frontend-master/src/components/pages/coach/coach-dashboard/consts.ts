import { FilterDefinition } from '@/components/common/filters/types'

export const FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'classTopic',
    group: {
      group_1: 0
    },
    label: 'Lesson',
    type: 'multiselect'
  },
  {
    id: 'student',
    group: {
      group_1: 0
    },
    label: 'Student',
    type: 'multiselect'
  },
  {
    id: 'dueDateWeek',
    group: {
      group_1: 0
    },
    label: 'Week number',
    type: 'multiselect'
  },
  {
    id: 'feedbackDate',
    group: {
      group_2: 0
    },
    label: 'Feedback due date',
    type: 'dateRange'
  },
  {
    id: 'assignmentType',
    group: {
      group_3: 0
    },
    label: 'Type',
    type: 'checkbox'
  },
  {
    id: 'assignmentStatus',
    group: {
      group_3: 0
    },
    label: 'Assignment Status',
    type: 'checkbox'
  }
] as const

export const DEFAULT_FILTER_VALUES = {
  assignmentStatus: [
    '13',
    '11',
    '9',
    '7',
    '5',
    '3',
    '1',
    '14',
    '12',
    '10',
    '8',
    '6',
    '4',
    '2',
    '15',
    '16',
    '20',
    '18'
  ]
}
