'use client'

import Link from 'next/link'
import React from 'react'
import { Check } from 'lucide-react'
import { Routes } from '../../../../../data/routes'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { Button } from '../../../../ui/button'

interface SuccessMessageProps {
  message: string | React.ReactNode
  showLoginButton?: boolean
}

const SuccessMessage: React.FC<SuccessMessageProps> = ({ message, showLoginButton }) => {
  const { organization } = useOrganization()

  return (
    <>
      <p className="text-gray-600 text-sm">{message}</p>
      {showLoginButton && (
        <Button variant="secondary" size="secondary">
          <Link href={`/${organization}${Routes.LOGIN}`}>Go to Letterly.io platform</Link>
        </Button>
      )}
    </>
  )
}

export const StepSuccess = () => {
  const getSuccessContent = () => {
    return {
      message: (
        <>
          <p className="text-gray-600 text-sm">Now you can log in to your account.</p>
        </>
      ),
      showLoginButton: true
    }
  }

  const { message, showLoginButton } = getSuccessContent()

  return (
    <div className="text-center space-y-6">
      <div className="mx-auto w-10 h-10 bg-[#D75D5D] rounded-lg flex items-center justify-center">
        <Check className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-base font-semibold">Thank you!</h2>
      <SuccessMessage message={message} showLoginButton={showLoginButton} />
    </div>
  )
}
