import React from 'react'
import { getSession } from '@/lib/auth'
import { RootNewPassword } from '@/components/pages/root/root-new-password/root-new-password'
import { getUserTypeValue } from '@/utils/get-user-type-value'

export default async function NewPasswordPage() {
  const session = await getSession()
  const userType = getUserTypeValue(session?.userType as unknown as string) // secure as there's always userType when New Password process is performing)
  const userEmail = session?.user.email as unknown as string // secure as there's always userEmail when New Password process is performing)

  return <RootNewPassword userType={userType} userEmail={userEmail} />
}
