import Tabs from 'components/common/tabs/tabs'
import { ViewError } from 'components/common/view-error/view-error'
import { ViewLoadingTable } from 'components/common/view-loading/view-loading-table'
import { ViewLoadingTabs } from 'components/common/view-loading/view-loading-tabs'
import { useClassId } from 'hooks/useClassId'
import { useOrganization } from 'hooks/useOrganization'
import { Check } from 'lucide-react'
import React, { useMemo } from 'react'
import { URL_PARAMS } from '../../../../../../../data/url-params'
import { useParentChildren } from '../../../../../../../services/query/useParentChildren'
import { SpecificStudentTab } from './specific-student-tab'
import { ResendInvitation } from './resend-invitation/resend-invitation'

const renderTabLabel = (label: string, status: boolean) => (
  <div className="flex items-center gap-2">
    {status && (
      <>
        <Check className="w-4 h-4" />
        <span>(Active)</span>
      </>
    )}
    <div>{label}</div>
  </div>
)

export const InnerStudentsTabs: React.FC = () => {
  const { organization } = useOrganization()
  const { classId } = useClassId()
  const { data, isError, isPending, error } = useParentChildren([
    organization,
    {
      includePendingRelations: true,
      take: 50
    }
  ])

  const memoizedTabsData = useMemo(() => {
    if (!data?.rawData) return []
    return data.rawData.data.map((student) => ({
      key: student.studentId,
      id: student.studentId,
      label: renderTabLabel(
        `${student.firstName} ${student.lastName}`,
        // @ts-expect-error Missing api types
        student.linkStatus.code === 'ACTIVE'
      ),
      content:
        // @ts-expect-error Missing api types
        student.linkStatus.code === 'ACTIVE' ? (
          <SpecificStudentTab studentId={Number(student.studentId)} />
        ) : (
          <React.Fragment>
            <ResendInvitation studentId={Number(student.studentId)} />
            <SpecificStudentTab studentId={Number(student.studentId)} />
          </React.Fragment>
        )
    }))
  }, [data?.rawData, organization, classId])

  if (isPending) {
    return (
      <ViewLoadingTabs>
        <ViewLoadingTable />
      </ViewLoadingTabs>
    )
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <Tabs
      tabs={memoizedTabsData}
      paramName={URL_PARAMS.STUDENT_ID}
      className="mt-6"
      variant="arrows"
    />
  )
}
