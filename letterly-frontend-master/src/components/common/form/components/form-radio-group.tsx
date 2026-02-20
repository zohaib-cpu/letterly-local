import React from 'react'
import { useFormContext } from 'react-hook-form'
import { RadioGroup, RadioGroupItem } from '../../../ui/radio-group'
import { FormItem, FormLabel, FormControl, FormField } from '../../../ui/form'
import ErrorMessage from './error-message'

interface FormRadioGroupProps {
  name: string
  label: string
  options: Array<{
    value: string
    label: string
  }>
  wrapperClass?: string
  required?: boolean
}

export const FormRadioGroup = ({
  name,
  label,
  options,
  wrapperClass,
  required
}: FormRadioGroupProps) => {
  const { control } = useFormContext()

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <FormItem className={wrapperClass}>
          <FormLabel>
            {label}
            {required && '*'}
          </FormLabel>
          <FormControl>
            <RadioGroup onValueChange={field.onChange} defaultValue={field.value}>
              {options.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <FormLabel htmlFor={option.value}>{option.label}</FormLabel>
                </div>
              ))}
            </RadioGroup>
          </FormControl>
          {error && <ErrorMessage className={`lg:col-span-2 w-full`}>{error.message}</ErrorMessage>}
        </FormItem>
      )}
    />
  )
}
