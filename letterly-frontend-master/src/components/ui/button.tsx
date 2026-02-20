import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowRight, Loader2 } from 'lucide-react'
import * as React from 'react'

import { cn } from 'utils/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap' +
    'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ' +
    'focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-70 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        default:
          'bg-primary rounded-xl text-sm font-bold text-white hover:bg-primary-600 hover disabled:bg-gray-200 disabled:text-gray-400',
        secondary:
          'text-primary text-xs font-bold hover:text-primary-600 disabled:text-gray-400 p-0',
        ghost: 'text-gray-500 hover:text-gray-700 font-medium text-[10px]',
        link: 'text-secondary font-normal text-xs hover:text-secondary-600 disabled:text-gray-400 underline',
        icon: 'text-gray-400 hover:text-secondary disabled:text-gray-200',
        nav: 'w-full flex justify-start text-gray-900 text-base hover:font-bold hover:bg-gray-100 rounded-lg',
        outlined:
          'rounded-lg text-gray-500 font-normal text-xs bg-white border-gray-200 border' +
          ' justify-between hover:border-primary',
        pagination: 'text-sm bg-transparent font-bold text-pagination hover:bg-transparent'
      },
      size: {
        default: 'h-10 px-4 py-2',
        secondary: 'p-0',
        ghost: 'px-2',
        icon: 'h-10 w-10',
        nav: 'px-4 py-6',
        outlined: 'p-3'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  isLoading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, asChild = false, isLoading, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'

    // When asChild is true, don't add extra children (Loader2, ArrowRight) as Slot expects single child
    if (asChild) {
      return (
        <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
          {children}
        </Comp>
      )
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        aria-disabled={isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
        {children}
        {variant === 'secondary' && (
          <ArrowRight className="ml-[2px] h-[14px] w-[14px]" aria-hidden="true" />
        )}
      </Comp>
    )
  }
)

Button.displayName = 'Button'

export { Button, buttonVariants }
