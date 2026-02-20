import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useCreateAdminCoach } from '@/services/mutation/useCreateAdminCoach'
import { CoachDialogFormData } from '../types'
import { format } from 'date-fns'

export const useSubmitCreateCoach = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const createCoach = useCreateAdminCoach()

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

    await createCoach.mutateAsync(
      [
        organization,
        {
          firstName: first_name,
          middleName: middle_name,
          lastName: last_name,
          email: email,
          dateOfBirth: format(new Date(date_of_birth), 'yyyy-MM-dd'),
          phone: phone_number as string,
          countryId: Number(country.id),
          stateProvinceId: Number(state_province.id),
          cityId: Number(city.id),
          postalCodeId: Number(postal_code.id),
          address1: address_1,
          educationalBackground: educational_background.map((edu: any) => ({
            educationalSchool: edu.educational_school,
            graduationYear: edu.educational_graduation_year
          }))
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_COACHES] })
          addSuccessToast(`New Coach has been successfully created.`)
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
