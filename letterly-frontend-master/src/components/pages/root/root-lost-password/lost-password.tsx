import { SiteLogo } from '../../../common/site-logo/site-logo'
import { Card, CardContent, CardHeader, CardTitle } from '../../../ui/card'
import { FormLostPassword } from './partials/form-lost-password'
import React from 'react'
import { CloseButton } from './partials/close-button'
import { BackToLoginButton } from './partials/back-to-login-button'

export const LostPassword = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center py-3">
      <Card className="w-full max-w-[550px] p-6 relative">
        <CloseButton />

        <CardHeader>
          <SiteLogo />
          <CardTitle className="pt-7 text-xs sm:text-2xl font-bold">Lost Password</CardTitle>
        </CardHeader>
        <CardContent>
          <FormLostPassword />

          <BackToLoginButton />
        </CardContent>
      </Card>
    </div>
  )
}
