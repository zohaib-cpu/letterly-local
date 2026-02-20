import React, { useEffect, useRef } from 'react'
import { SubmitButton } from '../../form/components/form-btn-submit'
import { useFormContext } from 'react-hook-form'
import { useScope } from '@/hooks/useScope'

export const BtnSaveWork: React.FC<{ intervalTime?: number; isParentScope: boolean }> = (props) => {
  const {
    formState: { isValid }
  } = useFormContext()
  const { intervalTime = 5, isParentScope } = props
  const { isAdminScope, isCoachScope, isLetterlyAdministratorScope, isSuperAdministratorScope } =
    useScope()
  const isEvaluatorMode =
    isAdminScope || isCoachScope || isLetterlyAdministratorScope || isSuperAdministratorScope
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isValid) return

    const triggerAutoSave = () => {
      buttonRef.current?.click()
    }

    const intervalId = setInterval(triggerAutoSave, intervalTime * 60 * 1000)

    return () => clearInterval(intervalId)
  }, [isValid, intervalTime])

  return (
    <SubmitButton
      disabled={isParentScope}
      ref={buttonRef}
      variant="link"
      id="update"
      className="p-0 space-x-3 mr-auto"
    >
      {isEvaluatorMode ? 'Save changes' : 'Save work'}
    </SubmitButton>
  )
}
