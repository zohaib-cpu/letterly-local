'use client'

import Banner from 'components/common/banner/banner'
import Tabs from 'components/common/tabs/tabs'
import { ViewError } from 'components/common/view-error/view-error'
import { Skeleton } from 'components/ui/skeleton'
import { useUserProfile } from 'services/query/useUserProfile'
import { URL_PARAMS } from '../../../../data/url-params'
import { useParentChildDetails } from '../../../../hooks/useParentChildDetails'
import { useScope } from '../../../../hooks/useScope'
import { CoachTab } from './partials/coach-tab/coach-tab'
import { CoursesTab } from './partials/courses-tab/courses-tab'
import { PersonalTab } from './partials/personal-tab/personal-tab'
import { StudentsTab } from './partials/students-tab/students-tab'
import { GuardiansTab } from './partials/guardians-tab/guardians-tab'
import { BillingTab } from './partials/billing-tab/billing-tab'
import { BioTab } from './partials/bio-tab/bio-tab'
import ProfileInitials from './partials/profile-avatar/profile-initials'
import { ReferralsTab } from '@/components/pages/shared/shared-profile/partials/referrals-tab/referrals-tab'
import { SubscriptionTab } from './partials/subscription-tab/subscription-tab'

export const Profile = () => {
  const {
    isStudentScope,
    isParentScope,
    isAdminScope,
    isCoachScope,
    isSuperAdministratorScope,
    isLetterlyAdministratorScope
  } = useScope()
  const { isParentChildScope } = useParentChildDetails()
  const { data, isPending, isError, error } = useUserProfile([])

  if (isPending) {
    return <ViewLoading />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <>
      <Banner
        renderProfileInfo={
          <div className="absolute -bottom-[48px] left-5">
            <ProfileInitials
              initials={data.userInitials}
              name={data.rawData.firstName || ''}
              subtitle="Letterly"
              initialAvatar={data.rawData.bioPicture || null}
            />
          </div>
        }
      />
      <Tabs
        variant="arrows"
        paramName={URL_PARAMS.ACTIVE_TAB}
        tabs={[
          {
            id: 'personal',
            label: 'Personal information',
            content: (
              <div className="max-w-4xl py-4">
                <PersonalTab
                  showAddress={
                    !(isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope)
                  }
                />
              </div>
            )
          },
          {
            id: 'guardians',
            label: 'Guardians',
            hidden: !isStudentScope && !isParentChildScope,
            content: (
              <div className="max-w-4xl py-4">
                <GuardiansTab />
              </div>
            )
          },
          {
            id: 'bio',
            label: 'Bio',
            hidden: isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope,
            content: (
              <div className="max-w-4xl py-4">
                <BioTab />
              </div>
            )
          },
          {
            id: 'students',
            label: 'Students',
            hidden: !isParentScope || isParentChildScope,
            content: (
              <div className="max-w-4xl py-4">
                <StudentsTab />
              </div>
            )
          },
          {
            id: 'coach',
            label: 'Coach',
            hidden: !isStudentScope && !isParentChildScope,
            content: (
              <div className="max-w-4xl py-4">
                <CoachTab />
              </div>
            )
          },
          {
            id: 'courses',
            label: 'Courses',
            hidden:
              isLetterlyAdministratorScope ||
              isSuperAdministratorScope ||
              isAdminScope ||
              isCoachScope ||
              isParentScope ||
              (isStudentScope && data?.isStudentBelowThirteen),
            content: (
              <div className="py-4">
                <CoursesTab />
              </div>
            )
          },
          {
            id: 'billing',
            label: 'Billing',
            hidden:
              isLetterlyAdministratorScope ||
              isSuperAdministratorScope ||
              isAdminScope ||
              isCoachScope ||
              (isStudentScope && data?.isStudentBelowThirteen),
            content: (
              <div className="py-4">
                <BillingTab />
              </div>
            )
          },
          {
            id: 'subscription',
            label: 'Subscription',
            hidden: !isStudentScope && !isParentChildScope,
            content: (
              <div className="max-w-4xl py-4">
                <SubscriptionTab />
              </div>
            )
          },
          {
            id: 'referrals',
            label: 'Referrals',
            hidden: data.rawData.viralLoopsReferrer === null,

            content: (
              <div className="py-4">
                <ReferralsTab />
              </div>
            )
          }
        ]}
      />
    </>
  )
}

const ViewLoading = () => {
  return (
    <div>
      <Skeleton className="h-40 mb-6" />
      <Skeleton className="h-10 max-w-lg mb-6" />
      <Skeleton className="h-40 max-w-4xl" />
    </div>
  )
}
