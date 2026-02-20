import React from 'react'
import { FieldsetAddressDetails } from './fieldset-address-details/fieldset-address-details'
import { FieldsetPersonalDetails } from './fieldset-personal-details/fieldset-personal-details'
import { VerificationBanners } from '@/components/pages/shared/shared-profile/partials/personal-tab/verification-banners/verification-banners'
import { FieldsetGoogleAccount } from './fieldset-google-account/fieldset-google-account'

export const PersonalTab: React.FC<{ showAddress: boolean }> = ({ showAddress }) => {
  return (
    <>
      <VerificationBanners />
      <FieldsetGoogleAccount />
      <FieldsetPersonalDetails />
      {showAddress && <FieldsetAddressDetails />}
    </>
  )
}
