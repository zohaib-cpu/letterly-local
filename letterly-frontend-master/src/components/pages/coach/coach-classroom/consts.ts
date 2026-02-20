import { FilterData, FilterDefinition } from '@/components/common/filters/types'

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
    id: 'archived',
    label: 'Archived',
    type: 'boolean',
    placeholder: 'Select status'
  },
  {
    id: 'deleted',
    label: 'Deleted',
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
  archived: {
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
  },
  deleted: {
    data: [
      {
        label: 'Deleted',
        value: true,
        id: 'deleted'
      },
      {
        label: 'Not deleted',
        value: false,
        id: 'not_deleted'
      }
    ]
  }
}
