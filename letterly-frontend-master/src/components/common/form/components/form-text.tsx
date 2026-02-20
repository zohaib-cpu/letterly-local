import ErrorMessage from 'components/common/form/components/error-message'
import React from 'react'
import { Controller, UseControllerProps } from 'react-hook-form'
import { Input, CommonInputAdditionalProps, CommonInputProps } from 'components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/utils/cn'

interface FormInputProps extends UseControllerProps, CommonInputAdditionalProps {
  label?: string
  additionalLabel?: React.ReactNode
  placeholder?: string
  type?: 'text' | 'password' | 'date' | 'email' | 'tel'
  className?: string
  wrapperClass?: string
  errorMessageClass?: string
  required?: boolean
  autoFocus?: boolean
  onTestDoubleClick?: () => void
}

export const FormText: React.FC<FormInputProps> = ({
  label,
  additionalLabel,
  name,
  control,
  rules,
  placeholder,
  type,
  className,
  showPasswordToggle,
  wrapperClass,
  errorMessageClass,
  required = false,
  autoFocus = false,
  onTestDoubleClick,
  ...props
}) => {
  return (
    <div className={cn('space-y-2', wrapperClass)}>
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
              <div className="flex flex-wrap">
                <Input
                  id={name}
                  type={type}
                  variant="form"
                  placeholder={placeholder}
                  className={`${className} ${error && 'border-primary'}`}
                  showPasswordToggle={showPasswordToggle}
                  autoFocus={autoFocus}
                  onDoubleClick={onTestDoubleClick}
                  {...props}
                  {...field}
                  value={field.value ?? ''}
                  // Remove onBlur trim - handle in form submission instead
                />
              </div>
              {additionalLabel && additionalLabel}
              {error && (
                <ErrorMessage
                  className={`lg:col-span-2 w-full ${errorMessageClass ? errorMessageClass : ''}`}
                >
                  {error.message}
                </ErrorMessage>
              )}
            </>
          )
        }}
      />
    </div>
  )
}

interface InputProps extends CommonInputProps {
  label?: string
  placeholder?: string
  type?: React.HTMLInputTypeAttribute
  className?: string
}

export const InputText: React.FC<InputProps> = ({
  label,
  name,
  placeholder,
  type,
  className,
  showPasswordToggle,
  ...props
}) => {
  return (
    <div className="space-y-2">
      {label && <Label htmlFor={name}>{label}</Label>}
      <>
        <Input
          id={name}
          type={type}
          variant="form"
          placeholder={placeholder}
          className={className}
          showPasswordToggle={showPasswordToggle}
          {...props}
        />
      </>
    </div>
  )
}
