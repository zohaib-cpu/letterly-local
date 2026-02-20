import * as yup from 'yup'
import { ADMIN_ASSIGN_STUDENT_CLASS_COACH_SCHEMA } from './schemas'

export type AdminAssignStudentClassCoachFormData = yup.InferType<
  typeof ADMIN_ASSIGN_STUDENT_CLASS_COACH_SCHEMA
>

export interface AdminAssignStudentClassCoachProps {
  studentId: number
}
