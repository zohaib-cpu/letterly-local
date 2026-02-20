import { FilterDefinition } from '@/components/common/filters/types'

export const FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'purchaseDate',
    label: 'Purchase date',
    type: 'dateRange',
    placeholder: 'Select date range'
  },
  {
    id: 'programId',
    label: 'Program',
    type: 'multiselect',
    placeholder: 'Select program'
  },
  {
    id: 'courseId',
    label: 'Course',
    type: 'multiselect',
    placeholder: 'Select course'
  },
  {
    id: 'classId',
    label: 'Class',
    type: 'multiselect',
    placeholder: 'Select class'
  }
]
