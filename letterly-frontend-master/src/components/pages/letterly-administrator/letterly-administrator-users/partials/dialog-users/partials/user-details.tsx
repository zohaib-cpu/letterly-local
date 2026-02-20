import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'

import { AdminUserDto } from '@/services/LetterlyApi'
import { BtnSendVerificationLnk } from '@/components/pages/admin/admin-organization-users/partials/btn-send-verification-lnk'
import { StatusBadge } from '@/components/common/status-badge/status-badge'

export const UserDetails = () => {
  const { dialogData } = useDialogContext<AdminUserDto>()

  const {
    firstName,
    middleName,
    lastName,
    userEmail,
    userPhone,
    userType,
    emailPendingVerification,
    phonePendingVerification,
    active,

    organization
  } = dialogData

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">First Name</div>
          <div className="font-medium">{firstName}</div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Last Name</div>
          <div className="font-medium">{lastName}</div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Middle Name</div>
          <div className="font-medium">
            <div className="flex items-center gap-2">{middleName}</div>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">User Type</div>
          <div className="font-medium">
            <div className="flex items-center gap-2">{userType.userType}</div>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Status</div>
          <div className="font-medium">
            <StatusBadge fallbackActive={active} showConsistencyWarning={false} />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Organization</div>
          <div className="font-medium">
            <div className="flex items-center gap-2">
              {organization ? (
                <>
                  <span>{organization.organizationName}</span>
                  {!organization.active && (
                    <span className="text-xs text-gray-500">(Inactive)</span>
                  )}
                </>
              ) : (
                <span className="text-gray-500">No organization</span>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Phone Number</div>
          <div className="font-medium flex flex-col">
            <div>{userPhone?.phoneNumber}</div>
            {phonePendingVerification === null || !phonePendingVerification ? (
              <BtnSendVerificationLnk username={userEmail.email} deliveryMedium="PHONE" />
            ) : (
              <span className="text-gray-400">Verified</span>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-gray-500">Email</div>
          <div className="font-medium flex flex-col">
            <div>{userEmail.email}</div>
            {emailPendingVerification === null || !emailPendingVerification ? (
              <BtnSendVerificationLnk username={userEmail.email} deliveryMedium="EMAIL" />
            ) : (
              <span className="text-gray-400">Verified</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
