import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { AdminUserDto } from '@/services/LetterlyApi'
import { DialogUserDetails } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/dialog-users/dialog-user-details'
import { DialogEditUser } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/dialog-users/dialog-edit-user'
import { DialogChangePassword } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/dialog-change-password/dialog-change-password'
import { DialogChangeAccessCode } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/dialog-change-access-code/dialog-change-access-code'
import { SetEnableUser } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/enable-user/set-enable-user'
import { GrantAdmin } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/grant-admin/grant-admin'
import { API_USER_TYPE } from '@/data/user-type'
import { VerifyUser } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/verify-user/verify-user'
import { ClearAccessCode } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/clear-access-code/clear-access-code'
import { ResetUserPassword } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/reset-user-password/reset-user-password'
import { ForceLogoutUser } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/force-logout-user/force-logout-user'
import { ForceNewPassword } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/force-new-password/force-new-password'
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
      <ForceLogoutUser userId={data.id} userName={data.fullUserName} />
      {(data.userType.id == API_USER_TYPE.ADMIN ||
        data.userType.id == API_USER_TYPE.SUPER_ADMIN ||
        data.userType.id == API_USER_TYPE.LETTERLY_ADMINISTRATOR) && (
        <>
          <GrantAdmin type="letterly-admin" userId={data.id} userName={data.fullUserName} />
          <GrantAdmin type="local-super-admin" userId={data.id} userName={data.fullUserName} />
          <GrantAdmin type="local-admin" userId={data.id} userName={data.fullUserName} />
        </>
      )}
      {!data.userEmail?.validated && (
        <VerifyUser userName={data.fullUserName} userId={data.id} type={'email'} />
      )}
      {!data.userPhone?.validated && (
        <VerifyUser userName={data.fullUserName} userId={data.id} type={'phone_number'} />
      )}
    </ActionsEllipsisDropdown>
  )
}
