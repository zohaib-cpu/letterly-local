import React from 'react'
import { RootSignup } from '../../../../components/pages/root/root-signup/root-signup'
import GoogleTagManager from '@/components/common/google-tag-manager/google-tag-manager'
import GoogleTagManagerNoScript from '@/components/common/google-tag-manager/google-tag-manager-noscript'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign up - Student'
}

export default function SignUpStudentPage() {
  return (
    <>
      <GoogleTagManager />
      <GoogleTagManagerNoScript />
      <RootSignup userType="STUDENT" />
    </>
  )
}
