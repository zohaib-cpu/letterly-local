import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from 'utils/cn'

const alertVariants = cva('relative w-full rounded-lg border p-4', {
  variants: {
    variant: {
      default: 'bg-gray-100 text-gray-900 border-gray-200',
      destructive: 'bg-[#FCEEEF80] text-gray-900 border-primary-300 [&>svg]:text-primary-600',
      success: 'bg-others-green-light text-gray-900 border-others-green [&>svg]:text-others-green'
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div ref={ref} role="alert" className={cn(alertVariants({ variant }), className)} {...props} />
))
Alert.displayName = 'Alert'

const AlertTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      className={cn('mb-1 text-xl font-medium leading-none tracking-tight', className)}
      {...props}
    />
  )
)
AlertTitle.displayName = 'AlertTitle'

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('text-sm [&_p]:leading-relaxed', className)} {...props} />
))
AlertDescription.displayName = 'AlertDescription'

export { Alert, AlertTitle, AlertDescription }
