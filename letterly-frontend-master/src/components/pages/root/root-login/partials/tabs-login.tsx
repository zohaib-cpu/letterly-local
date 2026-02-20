import React from 'react'

import Tabs, { TabProps } from '../../../../common/tabs/tabs'
import { FormLogin } from './form-login'
import { SignUpRoles } from './sign-up-roles'

const tabs: TabProps[] = [
  {
    id: 'login',
    label: 'Login',
    content: <FormLogin />
  },
  {
    id: 'signup',
    label: 'Sign up',
    content: <SignUpRoles />
  }
]

export const TabsLogin = () => {
  return <Tabs tabs={tabs} />
}
