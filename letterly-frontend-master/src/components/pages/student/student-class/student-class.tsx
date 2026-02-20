'use client'

import { BannerClassroom } from './partials/banner-classroom'
import { StudyPlanTabs } from './partials/study-plan-tabs'
import { CourseOverview } from './partials/course-overview'
import { WhatYoullLearn } from './partials/what-youll-learn'
import { UpgradeToBootcamp } from './partials/upgrade-to-bootcamp'
import React from 'react'

export const StudentClass: React.FC = () => {
  return (
    <section>
      <div className="w-full pb-12 lg:pb-24">
        <div className="mt-8 mb-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_24rem] gap-6">
            <div className="lg:col-span-2">
              <BannerClassroom />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_24rem] gap-6 mt-4 mb-8">
          <div className="space-y-6 px-8">
            <CourseOverview />
            <div>
              <div className="mb-4">
                <h2 className="text-2xl font-semibold mb-2">Study Plan</h2>
              </div>
              <StudyPlanTabs />
            </div>
          </div>

          <div className="space-y-6">
            <WhatYoullLearn />
            <UpgradeToBootcamp />
          </div>
        </div>
      </div>
    </section>
  )
}
