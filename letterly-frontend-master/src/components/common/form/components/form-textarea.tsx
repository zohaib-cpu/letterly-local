import ErrorMessage from 'components/common/form/components/error-message'
import React from 'react'
import { Controller, UseControllerProps } from 'react-hook-form'
import { CommonInputAdditionalProps } from 'components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { cn } from '@/utils/cn'

interface FormTextareaProps extends UseControllerProps, CommonInputAdditionalProps {
  label?: string
  additionalLabel?: React.ReactNode
  placeholder?: string
  className?: string
  wrapperClass?: string
  maxLength?: number
  required?: boolean
}

export const FormTextArea: React.FC<FormTextareaProps> = ({
  label,
  additionalLabel,
  name,
  control,
  rules,
  placeholder,
  className,
  wrapperClass,
  required = false,
  ...props
}) => {
  return (
    <div className={cn('flex flex-col space-y-2', wrapperClass)}>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field, fieldState: { error } }) => {
          return (
            <>
              {label && (
                <Label className={`grid ${props.disabled && 'pointer-events-none'}`} htmlFor={name}>
                  {label}
                  {required && '*'}
                </Label>
              )}
              <Textarea
                id={name}
                variant="form"
                placeholder={placeholder}
                className={className}
                {...props}
                {...field}
              />
              {additionalLabel && additionalLabel}
              {error && <ErrorMessage>{error.message}</ErrorMessage>}
            </>
          )
        }}
      />
    </div>
  )
}
