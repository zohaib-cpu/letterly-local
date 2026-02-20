'use client'

import { cva, VariantProps } from 'class-variance-authority'
import { Search, Eye, EyeOff } from 'lucide-react'
import * as React from 'react'

import { cn } from 'utils/cn'

const variants = cva('placeholder-white disabled:cursor-not-allowed focus:outline-none', {
  variants: {
    variant: {
      globalSearch:
        'bg-white placeholder-gray-500 pl-6 pr-10 py-2 rounded-[40px] h-full text-sm text-gray-500 xl:w-[350px]',
      invite:
        'placeholder:font-normal placeholder:text-[9px] w-full p-2 rounded bg-gray-600 text-white text-[9px] font-normal',
      search: 'placeholder-gray-500 border py-3 pr-3 pl-10 rounded text-gray-500 text-xs',
      login: 'placeholder-gray-500 border p-4 rounded-lg text-gray-500 placeholder:text-base',
      form:
        'placeholder-gray-500 border p-3 rounded-lg text-gray-500 placeholder:text-base focus:border-primary ' +
        'disabled:pointer-events-none disabled:bg-[white] disabled:border-none disabled:text-gray-900 hover:border-primary'
    }
  }
})

export interface CommonInputAdditionalProps extends VariantProps<typeof variants> {
  showPasswordToggle?: boolean
}

export interface CommonInputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    CommonInputAdditionalProps {}

const Input = React.forwardRef<HTMLInputElement, CommonInputProps>(
  ({ className, variant, type, showPasswordToggle = false, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false)

    const togglePasswordVisibility = () => setShowPassword(!showPassword)

    const renderIcon = () => {
      if (variant === 'globalSearch' && props.value === '') {
        return <Search className="h-4 w-4 text-gray-800" />
      }
      if (variant === 'search') {
        return <Search className="h-5 w-5 text-gray-500" />
      }
      return null
    }

    const renderPasswordToggle = () => {
      if (showPasswordToggle && type === 'password') {
        return (
          <div
            className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
            onClick={togglePasswordVisibility}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-gray-500" />
            ) : (
              <Eye className="h-4 w-4 text-gray-500" />
            )}
          </div>
        )
      }
      return null
    }

    const getIconPosition = () => {
      if (variant === 'globalSearch') return 'right-[18px]'
      if (variant === 'search') return 'left-0'
      return ''
    }

    return (
      <div className="relative w-full">
        <input
          type={showPassword ? 'form' : type}
          className={cn(variants({ variant }), className)}
          ref={ref}
          {...props}
        />
        <div className={`absolute inset-y-0 ${getIconPosition()} pl-3 flex items-center`}>
          {renderIcon()}
        </div>
        {renderPasswordToggle()}
      </div>
    )
  }
)

Input.displayName = 'Input'

export { Input }
