'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Zap } from 'lucide-react'
import { useClassData } from '../hooks/useClassData'
import { useSubscriptionClass } from '../hooks/useSubscriptionClass'

export const UpgradeToBootcamp: React.FC = () => {
  const { rawData, isPending, isError } = useClassData()
  const { isSubscriptionClass } = useSubscriptionClass()

  if (isPending || isError || !rawData) {
    return null
  }

  const relatedBootcampCourse = (rawData as any).relatedBootcampCourse

  // Only display if:
  // 1. Class belongs to subscription program
  // 2. relatedBootcampCourse is set
  // Note: Block is visible to all students, regardless of subscription status
  if (!isSubscriptionClass || !relatedBootcampCourse) {
    return null
  }

  // Format price as currency
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price)
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-[#FEFBEB] p-6">
      {/* Header Section */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-[#EAA000] flex items-center justify-center flex-shrink-0">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 text-left">Upgrade to Bootcamp</h3>
      </div>

      {/* Description Section */}
      <p className="text-sm text-gray-700 mb-4">
        Upgrade to get portfolio reviews, design critiques from industry professionals, access to
        premium design resources, and guaranteed job placement assistance.
      </p>

      {/* Call to Action Section */}
      <div className="flex items-center justify-between gap-4">
        {relatedBootcampCourse.costUSD !== undefined && (
          <span className="text-3xl font-bold text-[#CE7A00]">
            {formatPrice(relatedBootcampCourse.costUSD)}
          </span>
        )}
        <Button className="bg-[#EAA000] hover:bg-[#D99000] text-white font-bold px-6">
          Upgrade Now
        </Button>
      </div>
    </div>
  )
}
