'use client'

import type { VariantProps } from 'class-variance-authority'
import React, { createContext, PropsWithChildren, useContext, useState, useCallback } from 'react'
import { FieldValues, FormProvider, UseFormProps, UseFormReturn } from 'react-hook-form'
import * as yup from 'yup'
import { buttonVariants } from '../../../ui/button'
import { useFormWithSchema } from '../hooks/useFormWithSchema'

export interface ButtonConfig {
  text?: string
  type?: 'button' | 'submit'
  hidden?: boolean
  className?: string
  variant?: VariantProps<typeof buttonVariants>['variant']
  disabled?: boolean
}

export interface FormStep<T extends FieldValues = any> {
  component: React.FC<{ form: UseFormReturn<T> }>
  stepName?: number
  requiredFieldsInformation?: boolean
  validation?: yup.ObjectSchema<any>
  backToLoginButton?: boolean
  nextButton?: ButtonConfig
  previousButton?: ButtonConfig
}

interface FormNavigationState {
  currentStep: number
  isFirstStep: boolean
  isLastStep: boolean
  totalSteps: number
}

interface MultiStepFormContextType<T extends FieldValues> extends FormNavigationState {
  StepComponent: React.FC<{ form: UseFormReturn<T> }>
  currentStepConfig: FormStep<T>
  handleNext: () => Promise<void>
  handlePrevious: () => void
  form: UseFormReturn<T>
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>
  header?: React.ReactNode
  footer?: React.ReactNode
  additionalData?: Record<string, any>
}

export type StepSubmitHandler<T extends FieldValues> = (
  data: T,
  stepName?: number,
  form?: UseFormReturn<T>
) => Promise<void> | void

export interface MultiStepFormProviderProps<T extends FieldValues> extends PropsWithChildren {
  steps: FormStep<T>[]
  defaultValues: T
  context?: any
  onSubmit: StepSubmitHandler<T>
  initialStep?: number
  header?: React.ReactNode
  footer?: React.ReactNode
  formOptions?: Omit<UseFormProps<T>, 'defaultValues'>
  previousFormHandler?: () => void
  additionalData?: Record<string, any>
}

const MultiStepFormContext = createContext<MultiStepFormContextType<any> | undefined>(undefined)

const useFormNavigation = (totalSteps: number, initialStep = 0) => {
  const [currentStep, setCurrentStep] = useState(initialStep)

  return {
    currentStep,
    setCurrentStep,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === totalSteps - 1,
    totalSteps
  }
}

const useStepSubmission = <T extends FieldValues>(
  form: UseFormReturn<T>,
  onSubmit: StepSubmitHandler<T>,
  stepConfig: FormStep<T>,
  isLastStep: boolean,
  setCurrentStep: (value: React.SetStateAction<number>) => void
) => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmission = useCallback(async () => {
    if (isSubmitting) return

    setIsSubmitting(true)
    let hasError = false

    try {
      await form.handleSubmit(async (data) => {
        try {
          await onSubmit(data, stepConfig.stepName, form)
        } catch (error) {
          hasError = true
          throw error
        }
      })()

      if (!hasError && !isLastStep) {
        setCurrentStep((prev) => prev + 1)
      }
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }, [form, onSubmit, stepConfig.stepName, isLastStep, setCurrentStep, isSubmitting])

  return handleSubmission
}

export function MultiStepFormProvider<T extends FieldValues>({
  steps,
  children,
  defaultValues,
  context,
  onSubmit,
  additionalData,
  header,
  footer,
  initialStep = 0,
  previousFormHandler,
  formOptions = {}
}: MultiStepFormProviderProps<T>) {
  const navigation = useFormNavigation(steps.length, initialStep)
  const { currentStep, isFirstStep, isLastStep, setCurrentStep } = navigation

  const currentStepConfig = steps[currentStep]
  const StepComponent = currentStepConfig.component

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues,
      context,
      ...formOptions
    },
    currentStepConfig.validation || yup.object()
  )

  const handleSubmission = useStepSubmission(
    form,
    onSubmit,
    currentStepConfig,
    isLastStep,
    setCurrentStep
  )

  const handleNext = useCallback(async () => {
    const isValid = await form.trigger()
    if (!isValid) return

    if (currentStepConfig.nextButton?.type === 'submit') {
      await handleSubmission()
    } else if (!isLastStep) {
      setCurrentStep((prev) => prev + 1)
    }
  }, [form, currentStepConfig.nextButton?.type, isLastStep, handleSubmission, setCurrentStep])

  const handlePrevious = useCallback(() => {
    if (!isFirstStep) {
      setCurrentStep((prev) => prev - 1)
    } else if (previousFormHandler) {
      previousFormHandler()
    }
  }, [isFirstStep, setCurrentStep, previousFormHandler])

  const contextValue = {
    ...navigation,
    StepComponent,
    currentStepConfig,
    handleNext,
    handlePrevious,
    form,
    header,
    footer,
    additionalData
  }

  return (
    <MultiStepFormContext.Provider value={contextValue}>
      <FormProvider {...form}>{children}</FormProvider>
    </MultiStepFormContext.Provider>
  )
}

export function useMultiStepForm<T extends FieldValues>() {
  const context = useContext(MultiStepFormContext)
  if (!context) {
    throw new Error('useMultiStepForm must be used within MultiStepFormProvider')
  }
  return context as MultiStepFormContextType<T>
}
