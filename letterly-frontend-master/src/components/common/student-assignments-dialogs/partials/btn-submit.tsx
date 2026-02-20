import React from 'react'
import { Button } from '@/components/ui/button'
import { useFormContext } from 'react-hook-form'

interface BtnSubmitProps {
  setShowSubmitConfirmation: (show: boolean) => void
  isParentScope?: boolean
}

export const BtnSubmit = ({ setShowSubmitConfirmation, isParentScope }: BtnSubmitProps) => {
  const { formState } = useFormContext()
  const { errors, isValid } = formState

  // Check if there are validation errors (e.g., no video recorded)
  const hasValidationErrors = Object.entries(errors).some(
    ([key, error]) => key !== 'root' && error?.type && error?.message
  )

  // Disable button if parent scope, form is invalid, or there are validation errors
  const isDisabled = isParentScope || !isValid || hasValidationErrors

  return (
    <Button disabled={isDisabled} onClick={() => setShowSubmitConfirmation(true)} type="button">
      Submit
    </Button>
  )
}
