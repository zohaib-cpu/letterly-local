import { forwardRef, useState, useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/utils/cn'

interface FormDurationProps {
  name: string
  label: string
  placeholder?: string
  min?: number
  max?: number
  wrapperClass?: string
  className?: string
  required?: boolean
}

// Convert seconds to mm:ss format
const formatDuration = (seconds: number): string => {
  if (seconds === 0 || !seconds) return '00:00'
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
}

// Convert mm:ss format to seconds
const parseDuration = (duration: string): number => {
  if (!duration || duration === '00:00') return 0
  const [minutes, seconds] = duration.split(':').map(Number)
  if (isNaN(minutes) || isNaN(seconds)) return 0
  return minutes * 60 + seconds
}

export const FormDuration = forwardRef<HTMLInputElement, FormDurationProps>(
  ({ name, label, placeholder, min = 0, max = 3600, wrapperClass, className, required }, ref) => {
    const {
      control,
      formState: { errors },
      watch
    } = useFormContext()
    const error = errors[name]
    const [displayValue, setDisplayValue] = useState('')
    const fieldValue = watch(name)

    // Update display value when field value changes (from external source)
    useEffect(() => {
      if (fieldValue && typeof fieldValue === 'number') {
        setDisplayValue(formatDuration(fieldValue))
      } else if (fieldValue === 0 || fieldValue === null || fieldValue === undefined) {
        setDisplayValue('')
      }
    }, [fieldValue])

    return (
      <div className={cn('space-y-2', wrapperClass)}>
        <Label
          htmlFor={name}
          className={cn(required && 'after:content-["*"] after:ml-0.5 after:text-red-500')}
        >
          {label}
        </Label>
        <Controller
          name={name}
          control={control}
          render={({ field }) => {
            return (
              <Input
                {...field}
                ref={ref}
                id={name}
                type="text"
                variant="form"
                placeholder={placeholder || '00:00'}
                className={cn('w-full', error && 'border-primary', className)}
                value={displayValue}
                onChange={(e) => {
                  setDisplayValue(e.target.value)
                }}
                onBlur={(e) => {
                  const duration = e.target.value
                  const seconds = parseDuration(duration)
                  field.onChange(seconds)
                  field.onBlur()
                }}
              />
            )
          }}
        />
        {error && <p className="text-sm text-red-500">{error.message as string}</p>}
        <p className="text-xs text-gray-500">
          Range: {formatDuration(min)} - {formatDuration(max)}
        </p>
      </div>
    )
  }
)

FormDuration.displayName = 'FormDuration'
