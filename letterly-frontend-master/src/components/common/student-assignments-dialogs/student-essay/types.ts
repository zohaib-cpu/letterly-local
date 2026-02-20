import {
  STUDENT_ESSAY_FORM_SCHEMA,
  createStudentEssayFormSchema
} from '@/components/common/student-assignments-dialogs/student-essay/schemas'
import * as yup from 'yup'

export type StudentEssayFormData = yup.InferType<typeof STUDENT_ESSAY_FORM_SCHEMA>
export type DynamicStudentEssayFormData = yup.InferType<
  ReturnType<typeof createStudentEssayFormSchema>
>
