import { FilterData, FilterDefinition } from '@/components/common/filters/types'

export const FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'promoCode',
    label: 'Promo code',
    type: 'text',
    placeholder: 'Search promo code...',
    group: {
      group_1: 0
    }
  },
  {
    id: 'course',
    label: 'Course',
    type: 'multiselect',
    group: {
      group_2: 0
    }
  },
  {
    id: 'active',
    label: 'Status',
    type: 'boolean',
    placeholder: 'Select status',
    group: {
      group_2: 0
    }
  },
  {
    id: 'discount',
    label: 'Discount',
    type: 'discount',
    group: {
      group_2: 1
    }
  },
  {
    id: 'validStartDate',
    label: 'Start Date',
    type: 'dateRange',
    group: {
      group_3: 0
    }
  },
  {
    id: 'validEndDate',
    label: 'End Date',
    type: 'dateRange',
    group: {
      group_3: 0
    }
  },
  {
    id: 'createdAt',
    label: 'Created at',
    type: 'dateRange',
    group: {
      group_3: 0
    }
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
  }
}
