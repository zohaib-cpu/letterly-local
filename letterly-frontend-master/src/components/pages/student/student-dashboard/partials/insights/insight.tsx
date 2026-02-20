import { Card } from '@/components/ui/card'
import { cn } from '@/utils/cn'
import React from 'react'

export type InsightProps = {
  description: string
  value: string | number
  icon: React.ReactNode
  decoration?: React.ReactNode
  className: string
}

export default function Insight(props: InsightProps) {
  const { value, description, icon, className, decoration } = props

  return (
    <Card
      className={cn(
        'flex items-start flex-col h-full px-4 py-3 rounded-xl relative overflow-hidden',
        className
      )}
    >
      {decoration}
      {icon}
      <p className="text-[12px] leading-4 text-white my-2">{description}</p>
      <p className="text-3xl leading-none font-medium text-white mt-auto">{value}</p>
    </Card>
  )
}
