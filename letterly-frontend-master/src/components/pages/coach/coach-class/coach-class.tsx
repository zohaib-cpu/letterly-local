'use client'

import React from 'react'
import { BannerClass } from './partials/banner-class'
import { TabsClassTopics } from '@/components/pages/coach/coach-class/partials/tabs-classtopic/tabs-classtopic'

export const CoachClass: React.FC = () => {
  return (
    <>
      <BannerClass />
      <TabsClassTopics />
    </>
  )
}
