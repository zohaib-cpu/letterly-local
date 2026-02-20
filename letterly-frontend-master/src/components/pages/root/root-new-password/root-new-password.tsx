import { SiteLogo } from '../../../common/site-logo/site-logo'
import { Card, CardContent, CardHeader, CardTitle } from '../../../ui/card'
import { FormNewPassword } from './partials/form-new-password'
import { USER_TYPE } from '@/data/user-type'
import React from 'react'

export const RootNewPassword: React.FC<{ userType: USER_TYPE; userEmail: string }> = (props) => {
  const { userType, userEmail } = props

  return (
    <div className="w-full min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-[550px] p-6">
        <CardHeader>
          <SiteLogo />
          <CardTitle className="pt-7 text-xl sm:text-2xl font-bold">New Password</CardTitle>
        </CardHeader>
        <CardContent>
          <FormNewPassword userType={userType} userEmail={userEmail} />
        </CardContent>
      </Card>
    </div>
  )
}
