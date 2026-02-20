import { SiteLogo } from '../../../common/site-logo/site-logo'
import { Card, CardContent, CardHeader, CardTitle } from '../../../ui/card'
import { FormResetPassword } from './partials/form-reset-password'

export const RootResetPassword = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-[550px] p-6">
        <CardHeader>
          <SiteLogo />
          <CardTitle className="pt-7 text-xl sm:text-2xl font-bold">Reset Password</CardTitle>
        </CardHeader>
        <CardContent>
          <FormResetPassword />
        </CardContent>
      </Card>
    </div>
  )
}
