import { FormPersonalDetails } from './partials/form-personal-details-tab/form-personal-details'
import { FormAddressDetails } from './partials/form-address-details/form-address-details'

export const PersonalInformationTab = () => {
  return (
    <div className="flex flex-col gap-6">
      <FormPersonalDetails />
      <FormAddressDetails />
    </div>
  )
}
