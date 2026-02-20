export const FORM_FIELD = {
  ORDER: 'order',
  KNOWLEDGE_POINT: 'knowledge_point',
  FROM_CLASS: 'from_class',
  FROM_LESSON: 'from_lesson',
  FROM_ASSIGNMENT: 'from_assignment',
  CLASSES: 'classes',
  LESSONS: 'lessons',
  ASSIGNMENTS: 'assignments'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.ORDER]: 'Order',
  [FORM_FIELD.KNOWLEDGE_POINT]: 'Knowledge Point',
  [FORM_FIELD.CLASSES]: 'Classes',
  [FORM_FIELD.LESSONS]: 'Lessons',
  [FORM_FIELD.ASSIGNMENTS]: 'Assignments',
  [FORM_FIELD.FROM_CLASS]: 'Class',
  [FORM_FIELD.FROM_LESSON]: 'Lesson',
  [FORM_FIELD.FROM_ASSIGNMENT]: 'Assignment'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.ORDER]: 'Enter order',
  [FORM_FIELD.KNOWLEDGE_POINT]: 'Select Knowledge Point',
  [FORM_FIELD.CLASSES]: 'Select Classes',
  [FORM_FIELD.LESSONS]: 'Select Lessons',
  [FORM_FIELD.ASSIGNMENTS]: 'Select Assignments',
  [FORM_FIELD.FROM_CLASS]: 'Select Class',
  [FORM_FIELD.FROM_LESSON]: 'Select Lesson',
  [FORM_FIELD.FROM_ASSIGNMENT]: 'Select Assignment',
  LESSON_FROM_CLASS_FIRST: 'Select Class First',
  ASSIGNMENT_FROM_LESSON_FIRST: 'Select Lesson First'
} as const
