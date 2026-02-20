import { FilterDefinition, FilterData } from '@/components/common/filters/types'

export const FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'active',
    label: 'Active',
    type: 'boolean',
    placeholder: 'Select status'
  },
  {
    id: 'closed',
    label: 'Closed',
    type: 'boolean',
    placeholder: 'Select status'
  },
  {
    id: 'archive',
    label: 'Archived',
    type: 'boolean',
    placeholder: 'Select status'
  }
]

export const FILTERS_DATA: FilterData = {
  active: {
    data: [
      {
        label: 'Active',
        value: true,
        id: 'active'
      },
      {
        label: 'Inactive',
        value: false,
        id: 'inactive'
      }
    ]
  },
  closed: {
    data: [
      {
        label: 'Closed',
        value: true,
        id: 'closed'
      },
      {
        label: 'Not closed',
        value: false,
        id: 'not_closed'
      }
    ]
  },
  archive: {
    data: [
      {
        label: 'Archived',
        value: true,
        id: 'archived'
      },
      {
        label: 'Not archived',
        value: false,
        id: 'not_archived'
      }
    ]
  }
}
