import React, { ReactNode } from 'react'
import Banner from '@/components/common/banner/banner'
import { ViewError } from '@/components/common/view-error/view-error'
import { useInsightsContext } from '../../context/context/insights-context'
import { MultipleSelect } from '@/components/common/multiple-select/multiple-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'

interface ClassesData {
  insightsClassesBannerOptions: Array<{ id: number; className: string }>
  isAllSelected: (classes: number[]) => boolean
  toggleAll: (classes: number[]) => number[]
  toggleClass: (classId: number, classes: number[]) => number[]
}

interface BannerInsightsBaseProps {
  classesData: ClassesData | undefined
  isPending: boolean
  isError: boolean
  error: any
  additionalControls?: ReactNode
}

export const BannerInsightsBase: React.FC<BannerInsightsBaseProps> = ({
  classesData,
  isPending,
  isError,
  error,
  additionalControls
}) => {
  const { insightsClasses, updateInsightsClasses } = useInsightsContext()

  const handleSelectClass = (classId: number) => {
    if (!classesData) return

    const newClasses =
      classId === 0
        ? classesData.toggleAll(insightsClasses)
        : classesData.toggleClass(classId, insightsClasses)

    if (newClasses) {
      updateInsightsClasses(newClasses)
    }
  }

  const renderClassSelect = () => {
    if (isPending) {
      return <ViewLoadingSelect className="w-[180px] h-10" />
    }

    if (isError) {
      return <ViewError error={error} />
    }

    if (!classesData) return null

    return (
      <MultipleSelect
        options={classesData.insightsClassesBannerOptions}
        selectedIds={insightsClasses}
        onToggle={handleSelectClass}
        isAllSelected={(ids) => classesData.isAllSelected(ids)}
        placeholder="Select Class"
      />
    )
  }

  return (
    <Banner
      title="Insights Report"
      description="Welcome to the Insights section. Your go-to source for maximising your learning experience on our platform."
      fullWidth
    >
      <div className="flex items-center gap-4">
        {additionalControls}
        {renderClassSelect()}
      </div>
    </Banner>
  )
}
