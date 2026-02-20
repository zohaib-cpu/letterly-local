import ErrorMessage from 'components/common/form/components/error-message'
import React from 'react'
import { Controller, UseControllerProps } from 'react-hook-form'
import { CommonInputAdditionalProps } from 'components/ui/input'
import { Label } from '@/components/ui/label'
import { PhoneInput } from '@/components/ui/phone-input'
import { cn } from '@/utils/cn'
import { isValidPhoneNumber } from 'react-phone-number-input'

interface FormInputProps extends UseControllerProps, CommonInputAdditionalProps {
  label?: string
  placeholder?: string
  className?: string
  wrapperClass?: string
  errorMessageClass?: string
  additionalLabel?: React.ReactNode
  required?: boolean
}

export const FormPhoneNumber: React.FC<FormInputProps> = ({
  label,
  name,
  control,
  placeholder,
  className,
  wrapperClass,
  additionalLabel,
  errorMessageClass,
  required = false,
  ...props
}) => {
  return (
    <div className={cn('space-y-2', wrapperClass)}>
      <Controller
        name={name}
        control={control}
        rules={{
          validate: (value) => isValidPhoneNumber(value)
        }}
        render={({ field, fieldState: { error } }) => {
          return (
            <>
              {label && (
                <Label
                  className={cn('grid', {
                    'pointer-events-none': props.disabled
                  })}
                  htmlFor={name}
                >
                  {label}
                  {required && '*'}
                </Label>
              )}
              <div className="flex flex-wrap">
                <PhoneInput
                  id={name}
                  variant="form"
                  countries={['US', 'GB', 'PL']}
                  placeholder={placeholder}
                  className={cn('w-full', {
                    className,
                    'border-primary': error
                  })}
                  {...props}
                  {...field}
                />
              </div>
              {additionalLabel && additionalLabel}
              {error && (
                <ErrorMessage
                  className={`lg:col-span-2 w-full ${errorMessageClass ? errorMessageClass : ''}`}
                >
                  {error?.message}
                </ErrorMessage>
              )}
            </>
          )
        }}
      />
    </div>
  )
}
