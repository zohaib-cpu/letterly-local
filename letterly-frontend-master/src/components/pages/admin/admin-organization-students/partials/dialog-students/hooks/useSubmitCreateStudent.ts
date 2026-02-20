import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { StudentFormData } from '../types'
import { useCreateAdminOrganizationUser } from '@/services/mutation/useCreateAdminOrganizationUser'
import { AdminCreateUserDto } from '@/services/LetterlyApi'
import { format } from 'date-fns'

export const useSubmitCreateStudent = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const createUser = useCreateAdminOrganizationUser()

  const handleSubmit: SubmitHandler<StudentFormData> = async (formData) => {
    const { first_name, middle_name, last_name, email, phone_number, date_of_birth } = formData

    await createUser.mutateAsync(
      [
        organization,
        {
          firstName: first_name,
          middleName: middle_name,
          lastName: last_name,
          email: email,
          phone: phone_number,
          userTypeId: 1 as AdminCreateUserDto['userTypeId'], // STUDENT = 1
          organizationSlug: organization,
          dateOfBirth: format(new Date(date_of_birth), 'yyyy-MM-dd')
        }
      ],
      {
        onSuccess: ({ data }) => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_STUDENTS] })
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_USERS] })
          addSuccessToast(`Student ${data.fullUserName} has been successfully created.`)
          handleClose()
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
