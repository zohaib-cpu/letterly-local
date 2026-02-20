import React from 'react'
import { FieldValues } from 'react-hook-form'
import { SubmitButton } from '../components/form-btn-submit'
import { Button } from '../../../ui/button'
import {
  MultiStepFormProvider,
  MultiStepFormProviderProps,
  useMultiStepForm
} from './multi-step-form-provider'
import { BackToLoginButton } from '@/components/pages/root/root-lost-password/partials/back-to-login-button'

export const MultiStepForm = <T extends FieldValues>({
  ...props
}: Omit<MultiStepFormProviderProps<T>, 'children'>) => {
  return (
    <MultiStepFormProvider {...props}>
      <MultiStepFormContent />
    </MultiStepFormProvider>
  )
}

const MultiStepFormContent = () => {
  const { handleNext, handlePrevious, form, StepComponent, currentStepConfig, header, footer } =
    useMultiStepForm()

  return (
    <div className="space-y-6">
      {header && header}
      <StepComponent form={form} />
      <div className="flex justify-between mt-4">
        {!currentStepConfig.previousButton?.hidden && (
          <Button
            onClick={handlePrevious}
            type="button"
            variant={currentStepConfig.previousButton?.variant || 'default'}
            className={currentStepConfig.previousButton?.className}
            disabled={currentStepConfig.previousButton?.disabled}
          >
            {currentStepConfig.previousButton?.text || 'Back'}
          </Button>
        )}
        {!currentStepConfig.nextButton?.hidden && (
          <SubmitButton
            disableOnServerErrors={true}
            onClick={handleNext}
            type={currentStepConfig.nextButton?.type || 'button'}
            variant={currentStepConfig.nextButton?.variant || 'default'}
            className={currentStepConfig.nextButton?.className}
          >
            {currentStepConfig.nextButton?.text || 'Next Step'}
          </SubmitButton>
        )}
      </div>
      {footer && footer}
      {currentStepConfig.requiredFieldsInformation ||
        (currentStepConfig.requiredFieldsInformation === undefined && (
          <div className="flex flex-col">
            <span className="text-xs text-gray-600">* - Field is required</span>
          </div>
        ))}
      {currentStepConfig.backToLoginButton && <BackToLoginButton />}
    </div>
  )
}
