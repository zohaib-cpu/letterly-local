'use client'

import Banner from '@/components/common/banner/banner'
import Tabs from '@/components/common/tabs/tabs'
import { TabRubrics } from './partials/tab-rubrics/tab-rubrics'
import { TabRubricTypes } from './partials/tab-rubric-types/tab-rubric-types'
import { URL_PARAMS } from '@/data/url-params'

export const AdminOrganizationRubrics = () => {
  const tabsData = [
    {
      label: 'Rubrics',
      id: 'rubrics-name',
      content: <TabRubrics />
    },
    {
      label: 'Rubric Types',
      id: 'rubrics-type',
      content: <TabRubricTypes />
    }
  ]

  return (
    <>
      <Banner title="Rubrics" />
      <Tabs tabs={tabsData} className="mt-6" paramName={URL_PARAMS.ACTIVE_TAB} />
    </>
  )
}
