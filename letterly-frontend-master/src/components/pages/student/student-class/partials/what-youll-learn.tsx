'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Play } from 'lucide-react'
import { useClassData } from '../hooks/useClassData'
import { useClassButtonText } from '../hooks/useClassButtonText'

export const WhatYoullLearn: React.FC = () => {
  const { rawData, isPending, isError } = useClassData()
  const { buttonText } = useClassButtonText()

  if (isPending || isError || !rawData) {
    return null
  }

  const whatYoullLearn = (rawData as any).whatYoullLearn

  if (!whatYoullLearn || !Array.isArray(whatYoullLearn) || whatYoullLearn.length === 0) {
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>What you'll learn</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 mb-6">
          {whatYoullLearn.map((item: string, index: number) => (
            <li key={index} className="flex items-start gap-2">
              <CheckCircle2 
                className="w-5 h-5 mt-0.5 flex-shrink-0" 
                style={{ color: 'rgba(48, 217, 68, 1)' }}
              />
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
        <Button className="w-full">
          <Play className="w-4 h-4 mr-2" />
          {buttonText}
        </Button>
      </CardContent>
    </Card>
  )
}
