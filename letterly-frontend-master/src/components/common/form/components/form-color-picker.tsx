'use client'

import { useState, useMemo, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Palette, X } from 'lucide-react'
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { useFormContext } from 'react-hook-form'
import { cn } from '@/utils/cn'
import { HexColorPicker } from 'react-colorful'

type PickerVariant = 'all' | 'solid' | 'gradient'
type PickerType = 'solid' | 'gradient'

interface ColorPickerProps {
  background: string
  setBackground: (background: string) => void
  pickerType: PickerType
  setPickerType: (type: PickerType) => void
  variant?: PickerVariant
  className?: string
  placeholder?: string
  disabled?: boolean
  showClearButton?: boolean
  onClear?: () => void
  id?: string
}

export function EnhancedColorPicker({
  background,
  setBackground,
  pickerType,
  setPickerType,
  variant = 'all',
  className,
  placeholder = 'Pick a color...',
  disabled = false,
  showClearButton = true,
  onClear,
  id
}: ColorPickerProps) {
  const [solidColor, setSolidColor] = useState<string>(background || '#ff75c3')
  const [open, setOpen] = useState<boolean>(false)

  const solids: string[] = [
    '#E2E2E2',
    '#ff75c3',
    '#ffa647',
    '#ffe83f',
    '#9fff5b',
    '#70e2ff',
    '#cd93ff',
    '#09203f'
  ]

  const gradients: string[] = [
    'linear-gradient(to bottom right,#accbee,#e7f0fd)',
    'linear-gradient(to bottom right,#d5d4d0,#d5d4d0,#eeeeec)',
    'linear-gradient(to bottom right,#000000,#434343)',
    'linear-gradient(to bottom right,#09203f,#537895)',
    'linear-gradient(to bottom right,#AC32E4,#7918F2,#4801FF)',
    'linear-gradient(to bottom right,#f953c6,#b91d73)',
    'linear-gradient(to bottom right,#ee0979,#ff6a00)',
    'linear-gradient(to bottom right,#F00000,#DC281E)',
    'linear-gradient(to bottom right,#00c6ff,#0072ff)',
    'linear-gradient(to bottom right,#4facfe,#00f2fe)',
    'linear-gradient(to bottom right,#0ba360,#3cba92)',
    'linear-gradient(to bottom right,#FDFC47,#24FE41)',
    'linear-gradient(to bottom right,#8a2be2,#0000cd,#228b22,#ccff00)',
    'linear-gradient(to bottom right,#40E0D0,#FF8C00,#FF0080)',
    'linear-gradient(to bottom right,#fcc5e4,#fda34b,#ff7882,#c8699e,#7046aa,#0c1db8,#020f75)',
    'linear-gradient(to bottom right,#ff75c3,#ffa647,#ffe83f,#9fff5b,#70e2ff,#cd93ff)'
  ]

  // Handle changes from the HexColorPicker
  const handleColorChange = (color: string) => {
    setSolidColor(color)
    if (pickerType === 'solid') {
      setBackground(color)
    }
  }

  // Handle clear button click
  const handleClear = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation()
    if (onClear) {
      onClear()
    } else {
      setBackground('')
    }
  }

  // Detect if the background is a solid color or gradient
  useEffect(() => {
    if (background) {
      if (background.startsWith('#') || background.startsWith('rgb')) {
        setSolidColor(background)
        setPickerType('solid')
      } else if (background.includes('gradient')) {
        setPickerType('gradient')
      }
    }
  }, [background])

  // Determine what tabs to show based on variant
  const renderTabs = () => {
    if (variant === 'solid') {
      return (
        <TabsList className="mb-4 w-full">
          <TabsTrigger className="flex-1" value="solid" size="small">
            Solid
          </TabsTrigger>
        </TabsList>
      )
    } else if (variant === 'gradient') {
      return (
        <TabsList className="mb-4 w-full">
          <TabsTrigger className="flex-1" value="gradient" size="small">
            Gradient
          </TabsTrigger>
        </TabsList>
      )
    } else {
      return (
        <TabsList className="mb-4 w-full">
          <TabsTrigger className="flex-1" value="solid" size="small">
            Solid
          </TabsTrigger>
          <TabsTrigger className="flex-1" value="gradient" size="small">
            Gradient
          </TabsTrigger>
        </TabsList>
      )
    }
  }

  // Determine default tab based on variant
  const defaultTab = useMemo((): PickerType => {
    if (variant === 'solid') return 'solid'
    if (variant === 'gradient') return 'gradient'
    return pickerType
  }, [variant, pickerType])

  const isEmpty = !background || background === ''
  const showClearIcon = showClearButton && !isEmpty && !disabled

  return (
    <Popover open={disabled ? false : open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outlined"
          role="combobox"
          type="button"
          disabled={disabled}
          className={cn(
            'justify-between overflow-hidden w-full',
            isEmpty && 'text-muted-foreground',
            disabled && 'opacity-50',
            className
          )}
        >
          <div className="flex w-full items-center gap-2">
            {!isEmpty ? (
              <div className="h-4 w-4 rounded transition-all" style={{ background }}></div>
            ) : (
              <Palette className="h-4 w-4" />
            )}
            <div className="flex-1 truncate text-left">{!isEmpty ? background : placeholder}</div>
          </div>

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
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-0">
        <Tabs
          defaultValue={defaultTab}
          className="w-full"
          value={pickerType}
          onValueChange={(value) => setPickerType(value as PickerType)}
        >
          {renderTabs()}

          <TabsContent value="solid" className="mt-0 px-4 py-3">
            {/* Predefined solid colors */}
            <div className="mb-4 flex flex-wrap gap-1">
              {solids.map((color) => (
                <div
                  key={color}
                  style={{ background: color }}
                  className="h-6 w-6 cursor-pointer rounded-md active:scale-105"
                  onClick={() => {
                    setBackground(color)
                    setSolidColor(color)
                  }}
                />
              ))}
            </div>

            {/* Color picker from react-colorful */}
            <div className="mb-4 justify-items-center">
              <HexColorPicker color={solidColor} onChange={handleColorChange} />
            </div>
          </TabsContent>

          <TabsContent value="gradient" className="mt-0 px-4 py-3">
            <div className="mb-2 flex flex-wrap gap-1">
              {gradients.map((gradient) => (
                <div
                  key={gradient}
                  style={{ background: gradient }}
                  className="h-6 w-6 cursor-pointer rounded-md active:scale-105"
                  onClick={() => setBackground(gradient)}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Input field for displaying and manually editing the color value */}
        <div className="p-4 pt-0">
          <Input
            id="custom"
            value={background}
            className="col-span-2 h-8 border rounded-sm w-full"
            onChange={(e) => setBackground(e.currentTarget.value)}
          />
        </div>
      </PopoverContent>
    </Popover>
  )
}

interface FormColorPickerProps {
  name: string
  label?: string
  required?: boolean
  wrapperClass?: string
  variant?: PickerVariant
  className?: string
  placeholder?: string
  disabled?: boolean
  showClearButton?: boolean
  customOnChange?: (value: string) => void
}

export function FormColorPicker({
  name,
  label,
  required = false,
  wrapperClass,
  variant = 'all',
  className,
  placeholder,
  disabled,
  showClearButton = true,
  customOnChange
}: FormColorPickerProps) {
  const form = useFormContext()
  const [pickerType, setPickerType] = useState<PickerType>('solid')

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => {
        const handleChange = (value: string) => {
          field.onChange(value)
          if (customOnChange) {
            customOnChange(value)
          }
        }

        const handleClear = () => {
          field.onChange('')
          if (customOnChange) {
            customOnChange('')
          }
        }

        return (
          <FormItem className={wrapperClass}>
            {label && (
              <FormLabel>
                {label}
                {required && <span className="text-destructive">*</span>}
              </FormLabel>
            )}
            <FormControl>
              <EnhancedColorPicker
                background={field.value || ''}
                setBackground={handleChange}
                pickerType={pickerType}
                setPickerType={setPickerType}
                variant={variant}
                className={cn('h-auto py-3 px-3 text-base', className)}
                placeholder={placeholder}
                disabled={disabled}
                showClearButton={showClearButton}
                onClear={handleClear}
                id={name}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}
