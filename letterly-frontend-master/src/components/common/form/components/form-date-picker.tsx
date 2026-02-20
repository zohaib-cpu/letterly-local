import React, { useState, useEffect } from 'react'
import { Controller, UseControllerProps } from 'react-hook-form'
import { format, parse, isValid } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import ErrorMessage from 'components/common/form/components/error-message'
import type { Matcher } from 'react-day-picker'
import { cn } from '@/utils/cn'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

interface FormDatePickerProps extends UseControllerProps {
  label?: string
  description?: string
  wrapperClass?: string
  onChange?: (date: Date | undefined) => void
  minDate?: Date
  maxDate?: Date
  fromYear?: number
  toYear?: number
  showSelectors?: boolean
  required?: boolean
}

export const FormDatePicker = ({
  label,
  name,
  control,
  description,
  wrapperClass,
  onChange,
  minDate,
  maxDate,
  fromYear = 1900,
  toYear = 2100,
  required,
  showSelectors = false,
  disabled
}: FormDatePickerProps) => {
  const [open, setOpen] = useState(false)

  const disabledDays: Matcher = (date: Date): boolean => {
    if (minDate && date < minDate) return true
    if (maxDate && date > maxDate) return true
    return false
  }

  const years = Array.from({ length: toYear - fromYear + 1 }, (_, i) => fromYear + i)
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ]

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
        render={({ field, fieldState: { error } }) => {
          return (
            <DatePickerInput
              field={field}
              error={error}
              onChange={onChange}
              disabled={disabled}
              minDate={minDate}
              maxDate={maxDate}
              fromYear={fromYear}
              toYear={toYear}
              showSelectors={showSelectors}
              open={open}
              setOpen={setOpen}
              description={description}
            />
          )
        }}
      />
    </div>
  )
}

// Separate component to properly use hooks
const DatePickerInput = ({
  field,
  error,
  onChange,
  disabled,
  minDate,
  maxDate,
  fromYear = 1900,
  toYear = 2100,
  showSelectors = false,
  open,
  setOpen,
  description
}: {
  field: any
  error: any
  onChange?: (date: Date | undefined) => void
  disabled?: boolean
  minDate?: Date
  maxDate?: Date
  fromYear?: number
  toYear?: number
  showSelectors?: boolean
  open: boolean
  setOpen: (open: boolean) => void
  description?: string
}) => {
  const currentDate = field.value || new Date()
  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  // State for manual input text
  const [inputValue, setInputValue] = useState<string>(
    field.value ? format(field.value, 'MM/dd/yyyy') : ''
  )

  // Update input value when field value changes (e.g., from calendar picker)
  useEffect(() => {
    if (field.value) {
      setInputValue(format(field.value, 'MM/dd/yyyy'))
    } else {
      setInputValue('')
    }
  }, [field.value])

  // Handle manual text input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)

    // Try to parse MM/DD/YYYY format
    const datePattern = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/
    const match = value.match(datePattern)

    if (match) {
      const [, month, day, year] = match
      try {
        // Parse the date in MM/DD/YYYY format
        const parsedDate = parse(value, 'MM/dd/yyyy', new Date())
        if (isValid(parsedDate)) {
          // Check if the parsed date matches the input (to avoid invalid dates like 13/32/2024)
          const formatted = format(parsedDate, 'MM/dd/yyyy')
          if (formatted === value) {
            field.onChange(parsedDate)
            if (onChange) onChange(parsedDate)
          }
        }
      } catch (err) {
        // Invalid date, don't update field value
      }
    } else if (value === '') {
      // Clear the date if input is empty
      field.onChange(undefined)
      if (onChange) onChange(undefined)
    }
  }

  // Handle input blur - validate and format
  const handleInputBlur = () => {
    if (inputValue && field.value) {
      // Reformat to ensure consistency
      setInputValue(format(field.value, 'MM/dd/yyyy'))
    } else if (inputValue && !field.value) {
      // If there's input but no valid date, clear it
      setInputValue('')
    }
  }

  const disabledDays: Matcher = (date: Date): boolean => {
    if (minDate && date < minDate) return true
    if (maxDate && date > maxDate) return true
    return false
  }

  const years = Array.from({ length: toYear - fromYear + 1 }, (_, i) => fromYear + i)
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ]

  // Handle toggleable-content date selection - closes popover
  const handleCalendarSelect = (date: Date | undefined) => {
    field.onChange(date)
    if (onChange) onChange(date)
    setOpen(false) // Close only when selecting directly from toggleable-content
  }

  // Handle selector changes - keeps popover open
  const handleSelectorChange = (date: Date) => {
    field.onChange(date)
    if (onChange) onChange(date)
  }

  return (
    <>
      <div className="relative flex items-center">
        <Input
          id={field.name}
          type="text"
          variant="form"
          placeholder="MM/DD/YYYY"
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          disabled={disabled}
          className={cn('pr-10', error && 'border-primary')}
        />
        <Popover modal={true} open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 h-full px-3 hover:bg-transparent"
              disabled={disabled}
              onClick={(e) => {
                e.preventDefault()
                setOpen(true)
              }}
            >
              <CalendarIcon className="h-4 w-4 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-4" align="start">
            {showSelectors && (
              <div className="flex gap-2 mb-4">
                <Select
                  value={months[currentMonth]}
                  onValueChange={(value) => {
                    const newDate = new Date(currentDate)
                    newDate.setMonth(months.indexOf(value))
                    handleSelectorChange(newDate)
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select month" />
                  </SelectTrigger>
                  <SelectContent>
                    {months.map((month) => (
                      <SelectItem key={month} value={month}>
                        {month}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  value={currentYear.toString()}
                  onValueChange={(value) => {
                    const newDate = new Date(currentDate)
                    newDate.setFullYear(parseInt(value))
                    handleSelectorChange(newDate)
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {years.map((year) => (
                      <SelectItem key={year} value={year.toString()}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            <Calendar
              mode="single"
              selected={field.value}
              onSelect={handleCalendarSelect}
              disabled={disabledDays}
              initialFocus
              month={currentDate}
              onMonthChange={(month) => {
                field.onChange(month)
                if (onChange) onChange(month)
              }}
              captionLayout={showSelectors ? undefined : 'dropdown'}
            />
          </PopoverContent>
        </Popover>
      </div>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
      {error && <ErrorMessage>{error.message}</ErrorMessage>}
    </>
  )
}
