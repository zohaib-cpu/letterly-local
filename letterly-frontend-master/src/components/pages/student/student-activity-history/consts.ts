import { FilterData, FilterDefinition } from '@/components/common/filters/types'

export const FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'allowedForPublication',
    label: 'Allowed for Publication',
    type: 'boolean',
    group: {
      group_1: 0
    }
  },
  {
    id: 'approvedForPublication',
    label: 'Approved for Publication',
    type: 'boolean',
    group: {
      group_1: 0
    }
  },
  {
    id: 'completed',
    label: 'Completed',
    type: 'boolean',
    group: {
      group_1: 0
    }
  },
  {
    id: 'published',
    label: 'Published',
    type: 'boolean',
    group: {
      group_1: 0
    }
  },
  {
    id: 'classTopic',
    label: 'Lessons',
    type: 'multiselect',
    group: {
      group_2: 0
    }
  }
]

export const FILTER_DATA: FilterData = {
  allowedForPublication: {
    data: [
      {
        label: 'Yes',
        value: true,
        id: 'allowed'
      },
      {
        label: 'No',
        value: false,
        id: 'not_allowed'
      }
    ]
  },
  completed: {
    data: [
      {
        label: 'Yes',
        value: true,
        id: 'completed'
      },
      {
        label: 'No',
        value: false,
        id: 'not_completed'
      }
    ]
  },
  approvedForPublication: {
    data: [
      {
        label: 'Yes',
        value: true,
        id: 'approved'
      },
      {
        label: 'No',
        value: false,
        id: 'not_approved'
      }
    ]
  },
  published: {
    data: [
      { label: 'Yes', value: true, id: 'published' },
      { label: 'No', value: false, id: 'not_published' }
    ]
  }
}
