import React from 'react'
import Tabs from '@/components/common/tabs/tabs'
import { AssignmentsTab } from './assignments-tab'
import { StudentsTab } from './students-tab'
import { DetailsTab } from './details-tab'
import { ClassOutlineTab } from './class-outline-tab'

export const TabsMain: React.FC = () => {
  const tabsData = [
    {
      key: 'class-outline',
      id: 'class-outline',
      label: 'Class Outline',
      content: <ClassOutlineTab />
    },
    {
      key: 'details',
      id: 'details',
      label: 'Details',
      content: <DetailsTab />
    },
    {
      key: 'students',
      id: 'students',
      label: 'Students',
      content: <StudentsTab />
    }
  ]

  return (
    <div className="mt-6">
      <Tabs className="min-w-full" variant="default" tabs={tabsData} />
    </div>
  )
}
