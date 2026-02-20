import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { CoachDialogFormData } from '../types'
import { format } from 'date-fns'
import { useUpdateAdminCoach } from '@/services/mutation/useUpdateAdminCoach'
import { AdminCoachDto } from '@/services/LetterlyApi'

export const useSubmitUpdateCoach = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { dialogData, handleClose } = useDialogContext<AdminCoachDto>()
  const { id, userEmail, userPhone } = dialogData
  const updateCoach = useUpdateAdminCoach()

  const handleSubmit: SubmitHandler<CoachDialogFormData> = async (formData) => {
    const {
      first_name,
      middle_name,
      last_name,
      email,
      date_of_birth,
      phone_number,
      country,
      state_province,
      city,
      postal_code,
      address_1,
      educational_background
    } = formData

    const shouldUpdatePhoneNumber = phone_number !== userPhone?.phoneNumber
    const shouldUpdateEmail = email !== userEmail?.email

    await updateCoach.mutateAsync(
      [
        id,
        organization,
        {
          firstName: first_name,
          middleName: middle_name,
          lastName: last_name,
          dateOfBirth: format(new Date(date_of_birth), 'yyyy-MM-dd'),
          countryId: Number(country.id),
          stateProvinceId: Number(state_province.id),
          cityId: Number(city.id),
          postalCodeId: Number(postal_code.id),
          address1: address_1,
          ...(shouldUpdateEmail && { email: email }),
          ...(shouldUpdatePhoneNumber && { phone: phone_number }),
          educationalBackground: educational_background.map((edu: any) => ({
            educationalSchool: edu.educational_school,
            graduationYear: edu.educational_graduation_year
          }))
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_COACHES] })
          addSuccessToast(`Coach has been successfully updated.`)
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
