export const FILTERS_DEFINITION = [
  {
    id: 'classWithProgramCourse',
    group: {
      group_1: 0
    },
    label: 'Class (Program - Course - Class)',
    type: 'multiselect',
    width: 'w-1/2'
  },
  {
    id: 'assignmentType',
    group: {
      group_1: 0
    },
    label: 'Essay Type (Worksheet/Lesson/Essay)',
    type: 'checkbox'
  },

  {
    id: 'createdAt',
    group: {
      group_2: 0
    },
    label: 'Created Date',
    type: 'dateRange'
  },
  {
    id: 'dueDate',
    group: {
      group_2: 0
    },
    label: 'Due Date',
    type: 'dateRange'
  },
  {
    id: 'lastUpdatedDate',
    group: {
      group_2: 0
    },
    label: 'Last Updated Date',
    type: 'dateRange'
  }
] as const
