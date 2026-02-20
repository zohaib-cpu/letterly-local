import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { AdminUserDto } from '@/services/LetterlyApi'
import { DialogUserDetails } from '@/components/pages/admin/admin-organization-users/partials/dialog-users/dialog-user-details'
import { DialogEditUser } from '@/components/pages/admin/admin-organization-users/partials/dialog-users/dialog-edit-user'
import { SetEnableUser } from '@/components/pages/admin/admin-organization-users/partials/enable-user/set-enable-user'
import { DialogChangeAccessCode } from '@/components/pages/admin/admin-organization-users/partials/dialog-change-access-code/dialog-change-access-code'
import { DialogChangePassword } from '@/components/pages/admin/admin-organization-users/partials/dialog-change-password/dialog-change-password'
import { API_USER_TYPE } from '@/data/user-type'
import { GrantAdminWrapper } from '@/components/pages/admin/admin-organization-users/partials/grant-admin/grant-admin'
import { ForceLogoutUser } from './force-logout-user/force-logout-user'
import { ResetUserPassword } from './reset-user-password/reset-user-password'
import { VerifyUser } from '@/components/pages/admin/admin-organization-users/partials/verify-user/verify-user'
import { ReinitializeUser } from '@/components/pages/admin/admin-organization-users/partials/reinitialize-user/reinitialize-user'
import { ClearAccessCode } from '@/components/pages/admin/admin-organization-users/partials/clear-access-code/clear-access-code'
import { ForceNewPassword } from '@/components/pages/admin/admin-organization-users/partials/force-new-password/force-new-password'
import { RemoveUser } from './remove-user/remove-user'

export const UserActions = ({ data }: { data: AdminUserDto }) => {
  return (
    <ActionsEllipsisDropdown>
      <DialogUserDetails data={data} />
      <DialogEditUser data={data} />
      <DialogChangePassword data={data} />
      <ResetUserPassword userId={data.id} userName={data.fullUserName} />
      <ForceNewPassword userId={data.id} userName={data.fullUserName} />
      <DialogChangeAccessCode data={data} />
      <ClearAccessCode userId={data.id} userName={data.fullUserName} />
      <SetEnableUser isActive={data.active} userId={data.id} userName={data.fullUserName} />
      {(data.userType.id == API_USER_TYPE.ADMIN ||
        data.userType.id == API_USER_TYPE.SUPER_ADMIN) && (
        <GrantAdminWrapper userId={data.id} userName={data.fullUserName} />
      )}
      <ForceLogoutUser userId={data.id} userName={data.fullUserName} />
      {!data.userEmail?.validated && (
        <VerifyUser userName={data.fullUserName} userId={data.id} type={'email'} />
      )}
      {!data.userPhone?.validated && (
        <VerifyUser userName={data.fullUserName} userId={data.id} type={'phone_number'} />
      )}
      {data.userType.userType === 'STUDENT' && (
        <ReinitializeUser userId={data.id} userName={data.fullUserName} type="insights" />
      )}
      {data.userType.userType === 'STUDENT' && (
        <ReinitializeUser userId={data.id} userName={data.fullUserName} type="user" />
      )}
      {/* Remove user */}
      <RemoveUser userId={data.id} userName={data.fullUserName} />
    </ActionsEllipsisDropdown>
  )
}
