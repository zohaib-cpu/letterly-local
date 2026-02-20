import Link from 'next/link'
import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { LucideIcon } from 'lucide-react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../../utils/cn'
import { Button } from '../../ui/button'

const metricCardVariants = cva('bg-white rounded-lg', {
  variants: {
    variant: {
      default: '',
      vertical: '',
      admin: 'bg-white'
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

const iconWrapperVariants = cva('relative flex items-center justify-center', {
  variants: {
    variant: {
      default: 'mr-4 p-4 rounded-full',
      vertical: 'mb-2 w-10 h-10 px-2 py-1 rounded-lg',
      admin: 'mr-4 p-4 rounded-full'
    }
  }
})

const iconVariants = cva('relative z-10', {
  variants: {
    variant: {
      default: 'h-8 w-8',
      vertical: 'h-5 w-5',
      admin: 'h-8 w-8'
    }
  }
})

const contentVariants = cva('', {
  variants: {
    variant: {
      default: 'flex items-center p-6',
      vertical: 'p-4',
      admin: 'flex items-center p-6 flex-wrap gap-4'
    }
  }
})

export interface MetricCardProps extends VariantProps<typeof metricCardVariants> {
  Icon: LucideIcon
  value: number | string
  description: string
  className?: string
  iconWrapperClassName?: string
  iconClassName?: string
  iconBgClassName?: string
  link?: {
    href: string
    text: string
  }
  component?: React.ReactNode
}

const MetricCard: React.FC<MetricCardProps> = ({
  Icon,
  value,
  description,
  variant = 'default',
  className,
  iconWrapperClassName,
  iconClassName,
  iconBgClassName,
  link,
  component
}) => {
  const content = (
    <>
      <div className={cn(iconWrapperVariants({ variant }), iconWrapperClassName)}>
        <div className={cn('absolute inset-0 opacity-10 rounded-full', iconBgClassName)} />
        {/* Icon with z-index to stay above the background */}
        <Icon className={cn(iconVariants({ variant }), iconClassName)} />
      </div>
      <div className="flex-grow">
        {variant === 'default' && (
          <>
            <p className="text-xs text-white">{description}</p>
            <p className="text-2xl font-bold text-white">{value.toString()}</p>
          </>
        )}
        {variant === 'vertical' && (
          <>
            <p className="text-2xl font-bold text-gray-950">{value.toString()}</p>
            <p className="text-xs text-gray-600">{description}</p>
          </>
        )}
        {variant === 'admin' && (
          <>
            <p className="text-2xl font-bold text-gray-950">{value.toString()}</p>
            <p className="text-xs text-gray-600">{description}</p>
          </>
        )}
      </div>
      {component && <div className="ml-4">{component}</div>}
    </>
  )

  return (
    <Card className={cn(metricCardVariants({ variant }), className)}>
      <CardContent className={contentVariants({ variant })}>{content}</CardContent>
      {link && (
        <CardContent>
          <Button variant="secondary" size="secondary">
            <Link href={link.href}>{link.text}</Link>
          </Button>
        </CardContent>
      )}
    </Card>
  )
}

export default MetricCard
