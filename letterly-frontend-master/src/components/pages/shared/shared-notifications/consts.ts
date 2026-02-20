import { FilterDefinition } from '@/components/common/filters/types'

export const FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'created',
    label: 'Date Range',
    type: 'dateRange',
    group: {
      group_1: 0
    }
  },
  {
    id: 'recordTypeId',
    label: 'Record Type',
    type: 'checkbox',
    group: {
      group_2: 0
    }
  }
]
