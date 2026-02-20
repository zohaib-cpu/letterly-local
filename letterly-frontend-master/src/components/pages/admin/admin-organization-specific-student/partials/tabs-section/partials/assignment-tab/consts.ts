import { FilterDefinition } from '@/components/common/filters/types'

export const ASSIGNMENT_FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'assignmentType',
    label: 'Assignment Type',
    type: 'checkbox',
    group: { 'first-group': 0 }
  },
  {
    id: 'assignmentOverallStatusType',
    label: 'Assignment Status',
    type: 'checkbox',
    group: { 'first-group': 0 }
  },
  {
    id: 'coach',
    label: 'Coach',
    type: 'multiselect',
    group: { 'first-group': 0 }
  },
  {
    id: 'classWithProgramCourse',
    label: 'Class (Program - Course - Class)',
    type: 'multiselect',
    group: { 'first-group': 0 },
    width: 'w-1/2'
  }
] as const
