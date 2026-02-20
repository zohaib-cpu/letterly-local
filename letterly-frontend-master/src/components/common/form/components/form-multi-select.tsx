import React, { useCallback, useState } from 'react'
import { Badge } from '@/components/ui/badge'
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
import { MultiSelectOptionsList } from './partials/multi-select-options-list'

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

interface MultiSelectProps<T = number> {
  isPopoverModal?: boolean
  value?: Option<T>[]
  options: Option<T>[]
  groups?: OptionGroup[]
  onChange: (options: Option<T>[]) => void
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
  onSearch?: (value: string) => void
  id?: string
}

export const MultiSelect = <T extends string | number = number>({
  value = [],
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
  isPopoverModal = false,
  id
}: MultiSelectProps<T>) => {
  const [open, setOpen] = useState(false)
  const { inputValue, handleSearchInput } = useSelectSearch(onSearch, searchQuery)
  const lastElementRef = useInfiniteScrollHandler(onLoadMore, infiniteScroll, isLoading, hasMore)

  const handleOptionSelect = useCallback(
    (option: Option<T>) => {
      const isSelected = value.some((item) => item.value === option.value)
      let newValue: Option<T>[]

      if (isSelected) {
        newValue = value.filter((item) => item.value !== option.value)
      } else {
        newValue = [...value, option]
      }

      onChange(newValue)
    },
    [value, onChange]
  )

  const handleClear = useCallback(
    (e: React.MouseEvent | React.KeyboardEvent) => {
      e.stopPropagation()
      if (onClear) {
        onClear()
      } else {
        onChange([])
      }
    },
    [onClear, onChange]
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!open && value.length > 0) {
        if (e.key === 'Backspace' || e.key === 'Delete') {
          e.preventDefault()
          const newValue = value.slice(0, -1)
          onChange(newValue)
        }
      }
    },
    [open, value, onChange]
  )

  const isEmpty = value.length === 0
  const showClearIcon = showClearButton && !isEmpty && !disabled

  return (
    <Popover open={disabled ? false : open} onOpenChange={setOpen} modal={isPopoverModal}>
      <PopoverTrigger asChild>
        <div className="relative w-full" onKeyDown={handleKeyDown}>
          <Button
            id={id}
            type="button"
            variant="outlined"
            role="combobox"
            aria-expanded={open}
            aria-haspopup="listbox"
            disabled={disabled}
            onClick={() => setOpen(true)}
            className={cn(
              'w-full min-h-[40px] h-auto justify-between overflow-hidden disabled:border-none disabled:text-gray-900 disabled:opacity-100',
              className
            )}
          >
            <ul
              className="flex flex-wrap gap-1 items-center list-none"
              aria-label="Selected options"
            >
              {isEmpty ? (
                <li>
                  <span className="text-gray-500">{placeholder}</span>
                </li>
              ) : (
                value.map((item) => (
                  <li key={item.value} className="flex items-center">
                    <Badge
                      variant="default"
                      className="flex items-center gap-1 max-w-[200px] group"
                    >
                      <span className="truncate">{item.label}</span>
                      <span className="sr-only" role="text">
                        , Press Delete or Backspace to remove
                      </span>
                    </Badge>
                  </li>
                ))
              )}
            </ul>
            <div className="flex items-center gap-2 ml-2">
              {showClearIcon && (
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleClear(e)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleClear(e)
                    }
                  }}
                  aria-label="Clear all selected options"
                  className="h-4 w-4 p-0.5 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-all hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  <X className="h-full w-full" />
                </span>
              )}
              <ChevronDown
                className={cn('h-4 w-4 shrink-0', {
                  'opacity-0': disabled
                })}
              />
            </div>
          </Button>
        </div>
      </PopoverTrigger>
      <PopoverContent className={cn('p-0', listWrapperClassName)}>
        <Command shouldFilter={!searchQuery}>
          <CommandInput
            placeholder={searchPlaceholder}
            value={inputValue}
            onValueChange={handleSearchInput}
          />
          <CommandList className="max-h-[200px] overflow-auto">
            <CommandEmpty>{emptyMessage}</CommandEmpty>
            <MultiSelectOptionsList
              options={options}
              groups={groups}
              selectedValues={value}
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

interface FormMultiSelectProps<T = number> extends Omit<MultiSelectProps<T>, 'onChange' | 'value'> {
  name: string
  label?: string
  required?: boolean
  wrapperClass?: string
  customOnChange?: (options: Option<T>[]) => void
}

export const FormMultiSelect = <T extends string | number = number>({
  label,
  name,
  required,
  wrapperClass,
  customOnChange,
  className,
  ...props
}: FormMultiSelectProps<T>) => {
  const form = useFormContext()

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => {
        const handleChange = (options: Option<T>[]) => {
          const value = options.length === 0 ? null : options
          field.onChange(value)

          if (customOnChange) {
            customOnChange(options)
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
              <MultiSelect
                {...props}
                value={field.value || []}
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
