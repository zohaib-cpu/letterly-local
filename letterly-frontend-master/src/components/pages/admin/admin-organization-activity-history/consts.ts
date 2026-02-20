import { FilterDefinition } from '@/components/common/filters/types'

export const TABS_IDS = {
  ALL_ASSIGNMENTS: 'all-assignments',
  WAITING_FOR_PUBLICATION: 'waiting-for-publication'
} as const

export const FILTERS_DEFINITION: FilterDefinition[] = [
  {
    id: 'allowedForPublication',
    label: 'Allowed for publication',
    type: 'boolean',
    placeholder: 'Select status',
    group: {
      group_1: 0
    }
  },
  {
    id: 'completed',
    label: 'Assignment completed',
    type: 'boolean',
    placeholder: 'Select status',
    group: {
      group_1: 0
    }
  },
  {
    id: 'approvedForPublication',
    label: 'Approved for publication',
    type: 'boolean',
    placeholder: 'Select status',
    group: {
      group_1: 0
    }
  },
  {
    id: 'published',
    label: 'Published',
    type: 'boolean',
    placeholder: 'Select status',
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
  },
  {
    id: 'student',
    label: 'Students',
    type: 'multiselect',
    group: {
      group_2: 0
    }
  },
  {
    id: 'coach',
    label: 'Coaches',
    type: 'multiselect',
    group: {
      group_2: 0
    }
  },
  {
    id: 'classWithProgramCourse',
    label: 'Class (Program - Course - Class)',
    type: 'multiselect',
    group: {
      group_2: 0
    },
    width: 'w-1/2'
  },
  {
    id: 'submissionUsageType',
    label: 'Usage type',
    type: 'multiselect',
    group: {
      group_2: 0
    }
  },
  {
    id: 'lastUpdated',
    label: 'Last update',
    type: 'dateRange',
    group: {
      group_3: 0
    }
  }
]
