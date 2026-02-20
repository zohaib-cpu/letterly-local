import { FilterData, FilterDefinition } from '@/components/common/filters/types'

export const FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'allowedForPublication',
    group: {
      group_1: 0
    },
    label: 'Allowed for publication',
    type: 'boolean',
    placeholder: 'Select status'
  },
  {
    id: 'completed',
    group: {
      group_1: 0
    },
    label: 'Assignment completed',
    type: 'boolean',
    placeholder: 'Select status'
  },
  {
    id: 'approvedForPublication',
    group: {
      group_1: 0
    },
    label: 'Approved for publication',
    type: 'boolean',
    placeholder: 'Select status'
  },
  {
    id: 'published',
    group: {
      group_1: 0
    },
    label: 'Published',
    type: 'boolean',
    placeholder: 'Select status'
  },
  {
    id: 'classTopic',
    group: {
      group_2: 0
    },
    label: 'Lessons',
    type: 'multiselect'
  },
  {
    id: 'student',
    group: {
      group_2: 0
    },
    label: 'Students',
    type: 'multiselect'
  },
  {
    id: 'lastUpdated',
    group: {
      group_3: 0
    },
    label: 'Last update',
    type: 'dateRange'
  }
]

export const FILTERS_DATA: FilterData = {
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
