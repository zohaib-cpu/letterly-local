'use client'

import Link from 'next/link'
import React from 'react'
import { Routes } from '../../../../../data/routes'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { useUserProfile } from '../../../../../services/query/useUserProfile'
import { ViewLoadingBanner } from '../../../../common/view-loading/view-loading-banner'
import { catchAxiosError } from '../../../../../utils/catch-axios-error'
import { Button } from '../../../../ui/button'
import { FormUserType } from '../../root-signup/partials/form-user-type'
import { SignUpVerificationAlerts } from './sign-up-verification-alerts'

export const StepVerification: React.FC = () => {
  const { organization } = useOrganization()
  const { data, isPending, error, isError } = useUserProfile([], {
    refetchOnWindowFocus: 'always'
  })

  if (isPending) {
    return (
      <>
        <VerificationHeading />
        <ViewLoadingBanner />
      </>
    )
  }

  if (isError) {
    return catchAxiosError(error)
  }

  const userEmail = data.rawData.userEmail?.email
  const userPhone = data.rawData.userPhone?.phoneNumber
  const isEmailPendingVerified = data.rawData.emailPendingVerification
  const isPhonePendingVerified = data.rawData.phonePendingVerification

  return (
    <div className="space-y-6">
      <VerificationHeading />
      <div className="space-y-4">
        {userPhone && (
          <SignUpVerificationAlerts
            type="PHONE"
            isVerified={!isPhonePendingVerified}
            username={userEmail}
          />
        )}
        <SignUpVerificationAlerts
          type="EMAIL"
          isVerified={!isEmailPendingVerified}
          username={userEmail}
        />
      </div>
      <Button>
        <Link href={`/${organization}${Routes.LOGIN}`}>
          {isEmailPendingVerified ? 'Skip for now' : 'Ok'}
        </Link>
      </Button>
    </div>
  )
}

const VerificationHeading = () => {
  return (
    <div>
      <FormUserType />
      <p className="text-gray-600 mb-6 text-sm">
        Last step is to confirm your email and phone number.
      </p>
    </div>
  )
}
