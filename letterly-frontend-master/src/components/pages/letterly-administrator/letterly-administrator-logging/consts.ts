import { FilterDefinition } from '@/components/common/filters/types'

export const FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'organization',
    label: 'Organization',
    type: 'text',
    placeholder: 'Search organization log...',
    group: {
      group_1: 0
    }
  },
  {
    id: 'user',
    label: 'User',
    type: 'text',
    placeholder: 'Search user log...',
    group: {
      group_1: 0
    }
  },
  {
    id: 'event',
    label: 'Event',
    type: 'text',
    placeholder: 'Search event log...',
    group: {
      group_1: 0
    }
  },
  {
    id: 'data',
    label: 'Data',
    type: 'text',
    placeholder: 'Search data log...',
    group: {
      group_1: 0
    }
  },
  {
    id: 'date',
    label: 'Date',
    type: 'dateRange',
    group: {
      group_1: 0
    }
  }
]
