import { TabsLogin } from './partials/tabs-login'
import { Card, CardContent, CardHeader, CardTitle } from '../../../ui/card'
import React from 'react'
import SiteLogo from '../../../../assets/logo-letterly.svg'

export const Login: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center py-3">
      <Card className="w-full max-w-[550px] p-6">
        <CardHeader>
          <SiteLogo className="mb-7" />
          <CardTitle className="text-xl sm:text-2xl font-bold">Welcome to Letterly 👋</CardTitle>
        </CardHeader>
        <CardContent>
          <TabsLogin />
        </CardContent>
      </Card>
    </div>
  )
}
