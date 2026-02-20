import React from 'react'
import { useOrganization } from '../../../../hooks/useOrganization'
import { useParentChildren } from '../../../../services/query/useParentChildren'
import { useUserProfile } from '../../../../services/query/useUserProfile'
import { EmailValidationBanner } from './partials/email-validation-banner'
import { PhoneValidationBanner } from './partials/phone-validation-banner'
import { StudentInvitationBanner } from './partials/student-invitation-banner'
import { USER_TYPE } from '@/data/user-type'

export const NotificationsDashboardBanner: React.FC<{ currentUserType: USER_TYPE }> = (props) => {
  const { currentUserType } = props

  if (currentUserType === 'PARENT') {
    return <ParentBanners />
  }

  if (currentUserType === 'STUDENT') {
    return <StudentBanners />
  }

  return
}

const StudentBanners = () => {
  const { data, isError, isPending } = useUserProfile([], {
    refetchOnWindowFocus: true
  })

  if (isPending) {
    return
  }

  if (isError) {
    return
  }

  const emailPendingVerification = data.rawData.emailPendingVerification
  const phonePendingVerification = data.rawData.phonePendingVerification

  if (!emailPendingVerification && !phonePendingVerification) {
    return
  }

  return (
    <div className="mb-10">
      {emailPendingVerification && <EmailValidationBanner email={data.rawData.userEmail?.email} />}
      {phonePendingVerification && (
        <PhoneValidationBanner
          phone={data.rawData.userPhone?.phoneNumber}
          username={data.rawData.userEmail?.email}
        />
      )}
    </div>
  )
}

const ParentBanners = () => {
  const { organization } = useOrganization()
  const {
    data: profileData,
    isError: isProfileError,
    isPending: isProfilePending
  } = useUserProfile([], {
    refetchOnWindowFocus: true
  })

  const {
    isError: isParentChildrenError,
    isPending: isParentChildrenPending,
    data: parentChildrenData
  } = useParentChildren([
    organization,
    {
      includePendingRelations: true
    }
  ])

  const isPending = isProfilePending || isParentChildrenPending
  const isError = isProfileError || isParentChildrenError

  if (isPending) {
    return
  }

  if (isError) {
    return
  }

  const emailPendingVerification = profileData.rawData.emailPendingVerification
  const phonePendingVerification = profileData.rawData.phonePendingVerification
  const isSomeStudentActive = parentChildrenData.isSomeStudentActive

  if (!emailPendingVerification && !phonePendingVerification && !isSomeStudentActive) {
    return
  }

  return (
    <div className="mb-10">
      {emailPendingVerification && (
        <EmailValidationBanner email={profileData.rawData.userEmail?.email} />
      )}
      {phonePendingVerification && (
        <PhoneValidationBanner
          phone={profileData.rawData.userPhone?.phoneNumber}
          username={profileData.rawData.userEmail?.email}
        />
      )}
      {!isSomeStudentActive && <StudentInvitationBanner parentChildrenData={parentChildrenData} />}
    </div>
  )
}
