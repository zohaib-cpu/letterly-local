import React, { useCallback, useState } from 'react'
import { ChevronDown, X } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Command, CommandEmpty, CommandInput, CommandList } from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { FetchNextPageOptions } from '@tanstack/react-query'
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { useFormContext } from 'react-hook-form'
import { useSelectSearch } from './hooks/useSelectSearch'
import { useInfiniteScrollHandler } from './hooks/useInfiniteScrollHandler'
import { SelectOptionsList } from './partials/single-select-options-list'

export interface Option<T = number> {
  id: T
  value: T
  label: string
  disabled?: boolean
  groupId?: string | number
}

export interface OptionGroup {
  id: string | number
  label: string
}

interface SelectProps<T = number> {
  isPopoverModal?: boolean
  value?: Option<T>
  options: Option<T>[]
  groups?: OptionGroup[]
  onChange: (option: Option<T>) => void
  onLoadMore?: (options?: FetchNextPageOptions) => Promise<unknown>
  hasMore?: boolean
  isLoading?: boolean
  onClear?: () => void
  placeholder?: string
  searchPlaceholder?: string
  emptyMessage?: string
  className?: string
  listWrapperClassName?: string
  showClearButton?: boolean
  disabled?: boolean
  infiniteScroll?: boolean
  searchQuery?: boolean
  isSearchVisible?: boolean
  onSearch?: (value: string) => void
  id?: string
}

export const Select = <T extends string | number = number>({
  value,
  options,
  groups,
  onChange,
  onLoadMore,
  hasMore = false,
  isLoading = false,
  placeholder = 'Select...',
  searchPlaceholder = 'Search...',
  emptyMessage = 'No results found.',
  className,
  onClear,
  listWrapperClassName,
  onSearch,
  showClearButton = true,
  disabled = false,
  infiniteScroll = false,
  searchQuery = false,
  isSearchVisible = true,
  isPopoverModal = false,
  id
}: SelectProps<T>) => {
  const [open, setOpen] = useState(false)
  const { inputValue, handleSearchInput } = useSelectSearch(onSearch, searchQuery)
  const lastElementRef = useInfiniteScrollHandler(onLoadMore, infiniteScroll, isLoading, hasMore)

  const handleClear = useCallback(
    (e: React.MouseEvent | React.KeyboardEvent) => {
      e.stopPropagation()
      if (onClear) {
        onClear()
      } else {
        onChange({} as Option<T>)
      }
    },
    [onClear, onChange]
  )

  const handleOptionSelect = useCallback(
    (option: Option<T>) => {
      onChange(option)
      setOpen(false)
    },
    [onChange, setOpen]
  )

  const isEmpty = !value || Object.keys(value).length === 0
  const showClearIcon = showClearButton && !isEmpty && !disabled

  return (
    <Popover open={disabled ? false : open} onOpenChange={setOpen} modal={isPopoverModal}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outlined"
          role="combobox"
          disabled={disabled}
          className={cn(
            'justify-between overflow-hidden disabled:border-none disabled:text-gray-900 disabled:opacity-100',
            className
          )}
        >
          <span className="overflow-hidden truncate">{isEmpty ? placeholder : value.label}</span>
          <div className="flex items-center gap-2">
            {showClearIcon && (
              <span
                role="button"
                tabIndex={0}
                onClick={(e) => handleClear(e)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleClear(e)
                  }
                }}
                aria-label="Clear selection"
                className="h-4 w-4 text-gray-500 cursor-pointer hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm"
              >
                <X className="h-4 w-4" />
              </span>
            )}
            <ChevronDown
              className={cn('h-4 w-4 shrink-0', {
                'opacity-0': disabled
              })}
            />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className={cn('p-0', listWrapperClassName)}>
        <Command shouldFilter={!searchQuery}>
          {isSearchVisible && (
            <CommandInput
              placeholder={searchPlaceholder}
              value={inputValue}
              onValueChange={handleSearchInput}
            />
          )}
          <CommandList className="max-h-[200px] overflow-auto">
            <CommandEmpty>{emptyMessage}</CommandEmpty>
            <SelectOptionsList
              options={options}
              groups={groups}
              selectedValue={value}
              onOptionSelect={handleOptionSelect}
              infiniteScroll={infiniteScroll}
              isLoading={isLoading}
              lastElementRef={lastElementRef}
            />
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

interface FormSelectProps<T = number> extends Omit<SelectProps<T>, 'onChange' | 'value'> {
  name: string
  label?: string
  required?: boolean
  wrapperClass?: string
  customOnChange?: (option: Option<T>) => void
}

export const FormSelect = <T extends string | number = number>({
  label,
  name,
  required,
  wrapperClass,
  customOnChange,
  className,
  ...props
}: FormSelectProps<T>) => {
  const form = useFormContext()

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => {
        const handleChange = (option: Option<T>) => {
          const value = Object.keys(option).length === 0 ? null : option
          field.onChange(value)

          if (customOnChange) {
            customOnChange(option)
          }
        }

        return (
          <FormItem className={wrapperClass}>
            {label && (
              <FormLabel>
                {label}
                {required && '*'}
              </FormLabel>
            )}
            <FormControl>
              <Select
                {...props}
                value={field.value}
                onChange={handleChange}
                className={cn('h-auto py-3 px-3 text-base', className)}
              />
            </FormControl>
            <FormMessage className="lg:col-span-2" />
          </FormItem>
        )
      }}
    />
  )
}
