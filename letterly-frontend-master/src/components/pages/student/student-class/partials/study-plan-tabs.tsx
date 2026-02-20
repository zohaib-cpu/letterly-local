'use client'

import React, { createContext, useContext } from 'react'
import Tabs from '@/components/common/tabs/tabs'
import { StudentSyllabus } from './student-syllabus'

// Context to share active tab state across tab content components
const ActiveTabContext = createContext<string>('syllabus')

export const useActiveTab = () => useContext(ActiveTabContext)

export const StudyPlanTabs: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<string>('syllabus')

  const tabsData = [
    {
      key: 'syllabus',
      id: 'syllabus',
      label: 'Syllabus',
      content: (
        <ActiveTabContext.Provider value={activeTab}>
          <div className="w-full" data-tab-id="syllabus">
            <StudentSyllabus tabId="syllabus" />
          </div>
        </ActiveTabContext.Provider>
      )
    }
  ]

  return (
    <Tabs
      tabs={tabsData}
      variant="default"
      tabContentClassName="w-full"
      onTabChange={setActiveTab}
    />
  )
}
