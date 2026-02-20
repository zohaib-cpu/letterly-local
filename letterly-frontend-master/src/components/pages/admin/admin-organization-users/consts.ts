import { FilterData, FilterDefinition } from '@/components/common/filters/types'

export const FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'firstName',
    label: 'First name',
    type: 'text',
    placeholder: 'Search first name...',
    group: {
      group_1: 0
    }
  },
  {
    id: 'lastName',
    label: 'Last name',
    type: 'text',
    placeholder: 'Search last name...',
    group: {
      group_1: 0
    }
  },
  {
    id: 'email',
    label: 'Email address',
    type: 'text',
    placeholder: 'Search email address...',
    group: {
      group_1: 0
    }
  },
  {
    id: 'phone',
    label: 'Phone number',
    type: 'text',
    placeholder: 'Search phone number...',
    group: {
      group_1: 0
    }
  },
  {
    id: 'userTypeId',
    label: 'User type',
    type: 'select',
    placeholder: 'Select user type',
    group: {
      group_2: 0
    }
  },
  {
    id: 'userRoleTypeId',
    label: 'User role type',
    type: 'select',
    placeholder: 'Select user role type',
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
    id: 'emailVerified',
    label: 'Email status',
    type: 'boolean',
    placeholder: 'Select email status',
    group: {
      group_2: 0
    }
  },
  {
    id: 'phoneVerified',
    label: 'Phone status',
    type: 'boolean',
    placeholder: 'Select phone status',
    group: {
      group_2: 0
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
  },
  phoneVerified: {
    data: [
      {
        label: 'Verified',
        value: true,
        id: 'verified'
      },
      {
        label: 'Not verified',
        value: false,
        id: 'not_verified'
      }
    ]
  },
  emailVerified: {
    data: [
      {
        label: 'Verified',
        value: true,
        id: 'verified'
      },
      {
        label: 'Not verified',
        value: false,
        id: 'not_verified'
      }
    ]
  }
}
