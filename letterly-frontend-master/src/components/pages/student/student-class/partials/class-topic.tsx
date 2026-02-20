import React, { useState } from 'react'
import { FiltersClassHeader } from '@/components/pages/student/student-class/partials/filters-class-header'
import { TableAssignments } from '@/components/pages/student/student-class/partials/table-assignments'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { URL_PARAMS } from '@/data/url-params'

interface ClassTopic {
  classTopicId: number
  classId: number
  organization: string
  parentHeaders: any
}

export const ClassTopicTab: React.FC<ClassTopic> = (props) => {
  const { classId, classTopicId } = props
  const [isRefreshing, setIsRefreshing] = useState(false)

  const filterProps = useFiltersContext({
    ignoredParams: [URL_PARAMS.CLASS_ID, URL_PARAMS.CLASS_TOPIC_ID, URL_PARAMS.ASSIGNMENT_ID]
  })

  return (
    <section className="w-full mt-6">
      <FiltersClassHeader
        classId={classId}
        classTopicId={classTopicId}
        setIsRefreshing={setIsRefreshing}
        {...filterProps}
      />
      <TableAssignments {...filterProps} {...props} isRefreshing={isRefreshing} />
    </section>
  )
}
