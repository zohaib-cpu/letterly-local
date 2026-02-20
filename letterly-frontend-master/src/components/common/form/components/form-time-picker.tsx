import React from 'react'
import { Controller, UseControllerProps } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input, CommonInputAdditionalProps } from '@/components/ui/input'
import ErrorMessage from 'components/common/form/components/error-message'
import { cn } from '@/utils/cn'

interface FormTimePickerProps extends UseControllerProps, CommonInputAdditionalProps {
  label?: string
  description?: string
  wrapperClass?: string
  onChange?: (time: string) => void
  minTime?: string
  maxTime?: string
  required?: boolean
}

export const FormTimePicker = ({
  label,
  name,
  control,
  description,
  wrapperClass,
  onChange,
  minTime,
  maxTime,
  required = false
}: FormTimePickerProps) => {
  return (
    <div className={cn('flex flex-col space-y-2', wrapperClass)}>
      {label && (
        <Label htmlFor={name}>
          {label}
          {required && '*'}
        </Label>
      )}
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <>
            <Input
              type="time"
              variant="form"
              className="w-full"
              id={name}
              min={minTime}
              max={maxTime}
              onChange={(e) => {
                field.onChange(e.target.value)
                if (onChange) {
                  onChange(e.target.value)
                }
              }}
              value={field.value || ''}
            />
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
            {error && <ErrorMessage>{error.message}</ErrorMessage>}
          </>
        )}
      />
    </div>
  )
}
