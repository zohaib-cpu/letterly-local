import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { UserFormData } from '../types'
import { AdminCoachDto, AdminCreateUserDto } from '@/services/LetterlyApi'
import { format } from 'date-fns'
import { useUpdateLetterlyAdministratorUser } from '@/services/mutation/letterly-administrator/useUpdateLetterlyAdministratorUser'

export const useSubmitUpdateUser = () => {
  const { addErrorToast, addSuccessToast } = useToasts()
  const { dialogData, handleClose } = useDialogContext<AdminCoachDto>()
  const { id } = dialogData
  const updateUser = useUpdateLetterlyAdministratorUser()

  const handleSubmit: SubmitHandler<UserFormData> = async (formData) => {
    const {
      first_name,
      middle_name,
      last_name,
      email,
      phone_number,
      user_type,
      date_of_birth,
      organization
    } = formData

    await updateUser.mutateAsync(
      [
        id,
        {
          firstName: first_name,
          middleName: middle_name,
          lastName: last_name,
          userTypeId: user_type.id as AdminCreateUserDto['userTypeId'],
          organizationSlug: organization.value,
          email: email,
          phone: phone_number,
          dateOfBirth: format(new Date(date_of_birth), 'yyyy-MM-dd')
        }
      ],
      {
        onSuccess: ({ data }) => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_USERS] })
          addSuccessToast(`User ${data.fullUserName} has been successfully updated.`)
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
