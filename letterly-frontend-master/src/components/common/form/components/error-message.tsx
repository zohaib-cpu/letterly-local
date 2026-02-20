import { cn } from '@/utils/cn'
import React, { PropsWithChildren } from 'react'
import { useFormContext } from 'react-hook-form'

interface ErrorMessageProps extends PropsWithChildren {
  className?: string
  size?: 'xs' | 'sm'
}

const ErrorMessage: React.FC<ErrorMessageProps> = (props) => {
  const { className, size = 'xs', children } = props

  return <span className={cn(`text-primary text-${size}`, className)}>{children}</span>
}

export default ErrorMessage

export const FormErrorMessages: React.FC<Omit<ErrorMessageProps, 'children'>> = (props) => {
  const { className, size } = props

  const formContext = useFormContext()

  if (!formContext) {
    return undefined
  }

  const { formState } = formContext
  const { errors } = formState

  if (!errors || Object.keys(errors).length === 0) {
    return undefined
  }

  return Object.entries(errors).map(([key, error]) => (
    <div key={key} className="text-primary">
      <ErrorMessage className={className} size={size}>
        {error
          ? (error.message as string)
          : 'Error occurred while submitting form. Please check all fields.'}
      </ErrorMessage>
    </div>
  ))
}
