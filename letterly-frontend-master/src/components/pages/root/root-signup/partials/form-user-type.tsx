import React from 'react'
import { useMultiStepForm } from '../../../../common/form/multi-step-form/multi-step-form-provider'

export const FormUserType = () => {
  const userType = useUserType()

  return (
    <h2 className="text-xl font-normal mb-4">
      <span style={{ textTransform: 'capitalize' }}>{userType?.toLowerCase()}</span>{' '}
      <span>registration active</span>
    </h2>
  )
}

export const useUserType = () => {
  const { additionalData } = useMultiStepForm()
  return additionalData && additionalData.type ? additionalData.type : 'User'
}
