import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { QUERY_KEY } from '../../../../../../../../../data/tanstack-key'
import { URL_PARAMS } from '../../../../../../../../../data/url-params'
import { queryClient } from '../../../../../../../../../lib/query-client'
import { useUserProfile } from '../../../../../../../../../services/query/useUserProfile'
import { catchAxiosError } from '../../../../../../../../../utils/catch-axios-error'
import { urlParamsHelper } from '../../../../../../../../../utils/url-param-helper'
import { StudentAddNewFormData } from '../types'
import { formatPhoneNumber } from '@/components/pages/root/root-signup/utils'
import { format } from 'date-fns'
import { useRouter } from 'next/navigation'
import { useCreateParentStudent } from '@/services/mutation/useCreateParentStudent'

export const useSubmitCreateNewStudent = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const router = useRouter()
  const createStudent = useCreateParentStudent()
  const { data } = useUserProfile([])

  const handleSubmit: SubmitHandler<StudentAddNewFormData> = async (formData) => {
    const parentUserEmail = data?.rawData.userEmail?.email as unknown as string

    const requiredFields = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      dateOfBirth: format(formData.dateOfBirth, 'yyyy-MM-dd'),
      email:
        parentUserEmail === formData.email
          ? `${parentUserEmail}+${formData.firstName.toLowerCase()}`
          : formData.email,
      relationship: Number(formData.relationship.value) as any,
      password: formData.new_password as string,
      confirmPassword: formData.confirm_password as string
    }

    const optionalFields = {
      ...(formData.phone_number && { phone: formatPhoneNumber(formData.phone_number) }),
      ...(formData.middleName && { middleName: formData.middleName }),
      ...(formData.suffix && { suffix: formData.suffix }),
      ...(formData.bioDescription && { bioDescription: formData.bioDescription })
    }

    await createStudent.mutateAsync(
      [
        organization,
        {
          ...requiredFields,
          ...optionalFields
        }
      ],
      {
        onSuccess: async (data) => {
          addSuccessToast(`New Student has been successfully created.`)
          handleClose()
          await queryClient.invalidateQueries({
            queryKey: [QUERY_KEY.PARENT_CHILDREN],
            refetchType: 'active'
          })

          if (data.data.id) {
            urlParamsHelper.updateUrl(
              [
                { name: URL_PARAMS.STUDENT_ID, value: String(data.data.id) },
                { name: URL_PARAMS.COURSES, value: 'true' }
              ],
              router,
              true,
              {
                navigationType: 'replace',
                scroll: false
              }
            )
          }
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
