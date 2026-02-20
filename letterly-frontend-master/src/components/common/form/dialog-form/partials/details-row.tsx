import React from 'react'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { cva, type VariantProps } from 'class-variance-authority'
import { getBadgeVariant } from '../../../../../utils/get-badge-variant'

const detailsRowVariants = cva('flex gap-2', {
  variants: {
    variant: {
      default: 'items-center',
      date: 'flex-col'
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

interface BadgeDetailsRowProps extends VariantProps<typeof detailsRowVariants> {
  className?: string
  label: string
  value: string
  type: 'badge'
  styles: React.CSSProperties
}

interface DefaultDetailsRowProps extends VariantProps<typeof detailsRowVariants> {
  className?: string
  label: string
  value: string
  type?: 'default' | 'date'
  styles?: never
}

type DetailsRowProps = BadgeDetailsRowProps | DefaultDetailsRowProps

const renderDate = (value: string) => (
  <div className="flex flex-col">
    <span>{format(new Date(value), 'MM/dd/yyyy')}</span>
    <span>{format(new Date(value), 'h:mm a')}</span>
  </div>
)

const renderBadge = (value: string, styles?: React.CSSProperties) => (
  <Badge size="table" variant={getBadgeVariant(value)} style={styles}>
    {value}
  </Badge>
)

export default function DetailsRow({
  label,
  value,
  type = 'default',
  styles,
  className
}: DetailsRowProps) {
  const renderContent = () => {
    if (type === 'date') return renderDate(value)
    if (type === 'badge') return renderBadge(value, styles)
    return value
  }

  const variant = type === 'date' ? 'date' : 'default'

  return (
    <div className={(detailsRowVariants({ variant }), className)}>
      <span className="text-sm text-gray-600 font-bold">{label}: </span>
      <span className="text-sm text-gray-600">{renderContent()}</span>
    </div>
  )
}
