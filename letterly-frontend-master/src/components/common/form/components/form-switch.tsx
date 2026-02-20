import React from 'react'
import { Controller, UseControllerProps } from 'react-hook-form'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import ErrorMessage from 'components/common/form/components/error-message'
import { cn } from '@/utils/cn'

interface FormSwitchProps extends UseControllerProps {
  label: string | React.ReactNode
  className?: string
  wrapperClass?: string
  disabled?: boolean
  onChange?: (checked: boolean) => void
  checked?: boolean
}

export const FormSwitch: React.FC<FormSwitchProps> = ({
  name,
  control,
  rules,
  label,
  className,
  wrapperClass,
  disabled,
  onChange,
  checked
}) => {
  return (
    <div className={wrapperClass}>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field, fieldState: { error } }) => {
          const handleChange = (checked: boolean) => {
            field.onChange(checked)
            if (onChange) {
              onChange(checked)
            }
          }

          // Ensure we always have a boolean value (default to false if undefined/null)
          const switchValue = checked ?? field.value ?? false

          return (
            <>
              <div className={cn('flex items-center space-x-2', className)}>
                <Switch
                  id={name}
                  checked={switchValue}
                  onCheckedChange={handleChange}
                  disabled={disabled}
                />
                <Label htmlFor={name}>{label}</Label>
              </div>
              {error && <ErrorMessage>{error.message}</ErrorMessage>}
            </>
          )
        }}
      />
    </div>
  )
}
