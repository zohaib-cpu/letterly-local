export const FILTERS_DEFINITION = [
  {
    id: 'student',
    group: {
      group_1: 0
    },
    label: 'Student',
    type: 'multiselect'
  },
  {
    id: 'coach',
    group: {
      group_1: 0
    },
    label: 'Coach',
    type: 'multiselect'
  },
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
      group_2: 0
    },
    label: 'Type',
    type: 'checkbox'
  },
  {
    id: 'assignmentStatus',
    group: {
      group_2: 0
    },
    label: 'Assignment Status',
    type: 'checkbox'
  }
] as const

export const DEFAULT_FILTER_VALUES = {
  assignmentStatus: [
    '13',
    '11',
    '9',
    '7',
    '5',
    '3',
    '1',
    '14',
    '12',
    '10',
    '8',
    '6',
    '4',
    '2',
    '15',
    '16',
    '20',
    '18'
  ]
}
