import ErrorMessage from 'components/common/form/components/error-message'
import React from 'react'
import { Controller, UseControllerProps } from 'react-hook-form'
import { Input, CommonInputAdditionalProps } from 'components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/utils/cn'

interface FormNumberProps extends UseControllerProps, CommonInputAdditionalProps {
  label?: string
  additionalLabel?: React.ReactNode
  placeholder?: string
  min?: number
  max?: number
  step?: number
  className?: string
  wrapperClass?: string
  required?: boolean
}

export const FormNumber: React.FC<FormNumberProps> = ({
  label,
  additionalLabel,
  name,
  control,
  rules,
  placeholder,
  min,
  max,
  step,
  className,
  wrapperClass,
  required = false,
  ...props
}) => {
  return (
    <div className={cn('space-y-2', wrapperClass)}>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field: { onChange, value, ...field }, fieldState: { error } }) => {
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
                  type="number"
                  variant="form"
                  placeholder={placeholder}
                  className={cn('w-full', className)}
                  min={min}
                  max={max}
                  step={step}
                  value={value === undefined || value === null ? '' : value}
                  onChange={(e) => {
                    const val = e.target.value === '' ? '' : Number(e.target.value)
                    onChange(val)
                  }}
                  {...props}
                  {...field}
                />
              </div>
              {additionalLabel && additionalLabel}
              {error && (
                <ErrorMessage className="lg:col-span-2 w-full">{error.message}</ErrorMessage>
              )}
            </>
          )
        }}
      />
    </div>
  )
}
