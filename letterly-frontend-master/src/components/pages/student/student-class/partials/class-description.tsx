'use client'

import React from 'react'
import { useClassData } from '../hooks/useClassData'

export const ClassDescription: React.FC = () => {
  const { rawData, isPending, isError } = useClassData()

  if (isPending || isError || !rawData) {
    return null
  }

  const description = (rawData as any).description

  if (!description) {
    return null
  }

  return (
    <div className="w-full rounded-lg pt-[10px]">
      <p className="text-sm text-white whitespace-pre-wrap">{description}</p>
    </div>
  )
}
