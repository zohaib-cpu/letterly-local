import * as yup from 'yup'

export const createStudentVideoFormSchema = () => {
  return yup.object({
    video: yup.mixed().required('Please record a video before submitting') // Video is required for submission
  })
}

export type StudentVideoFormData = yup.InferType<ReturnType<typeof createStudentVideoFormSchema>>
