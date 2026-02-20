import ErrorMessage from 'components/common/form/components/error-message'
import React from 'react'
import { Controller, UseControllerProps } from 'react-hook-form'
import { CommonInputAdditionalProps } from 'components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'

interface FormCheckboxProps extends UseControllerProps, CommonInputAdditionalProps {
  label?: React.ReactNode
  placeholder?: string
  className?: string
  wrapperClass?: string
  onCheckedChange?: (checked: boolean) => void
  displayError?: boolean
}

export const FormCheckbox = ({
  label,
  name,
  control,
  wrapperClass,
  onCheckedChange,
  displayError = true,
  ...rest
}: FormCheckboxProps) => {
  return (
    <div className={wrapperClass}>
      {label && (
        <Label className="w-full" htmlFor={name}>
          {label}
        </Label>
      )}
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <>
            <Checkbox
              id={name}
              checked={field.value}
              onCheckedChange={(checked) => {
                field.onChange(checked)
                if (onCheckedChange) {
                  onCheckedChange(Boolean(checked))
                }
              }}
              {...rest}
            />
            {error && displayError && <ErrorMessage>{error.message}</ErrorMessage>}
          </>
        )}
      />
    </div>
  )
}
