import React from 'react'
import { Book, Star, FileText, Clock, Info } from 'lucide-react'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingBanner } from '@/components/common/view-loading/view-loading-banner'
import MetricCard from '@/components/common/metric-card/metric-card'
import { UseQueryResult } from '@tanstack/react-query'
import { StatisticDto } from '@/services/LetterlyApi'
import { formatNumber } from '@/utils/format-number'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface StatisticsData {
  rawData: StatisticDto
}

interface ReportBoxesBaseProps<T extends StatisticsData> {
  statisticsData: UseQueryResult<T, unknown>
}

const formatValue = (value: number): string | number => {
  return value === 0 ? 'NA' : value
}

const formatPercentage = (value: number): string => {
  return value === 0 ? 'NA' : `${value}%`
}

export const ReportBoxesBase = <T extends StatisticsData>({
  statisticsData: { data, isPending, isError, error }
}: ReportBoxesBaseProps<T>) => {
  if (isPending) {
    return <ViewLoadingBanner />
  }

  if (isError) {
    return <ViewError error={error instanceof Error ? error : new Error('Unknown error')} />
  }

  const numberAssignmentsVer2 = Number(data.rawData?.numberAssignmentsVer2)
  const numberAssignments = Number(data.rawData.numberAssignments)
  const weeklyScore = Number(data.rawData.averageGrade)
  const wordsWritten = Number(data.rawData.wordWritten)
  const minutesWriting = Number(data.rawData.timeSpentStudying)

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {/* 1. Number of Assignments */}
        <MetricCard
          className="bg-gradient-primary"
          Icon={Book}
          iconClassName="text-primary"
          iconWrapperClassName="bg-secondary-50"
          description="Number of Assignments"
          value={formatValue(numberAssignmentsVer2 || numberAssignments)}
        />

        {/* 2. Weekly Score */}
        <MetricCard
          className="bg-gradient-tertiary"
          Icon={Star}
          iconWrapperClassName="bg-secondary-50"
          iconClassName="text-others-yellow"
          description="Weekly Score"
          value={formatPercentage(weeklyScore)}
        />

        {/* 3. # of Words Written */}
        <MetricCard
          className="bg-gradient-secondary"
          Icon={FileText}
          iconClassName="text-secondary"
          iconWrapperClassName="bg-secondary-50"
          description="# of Words Written"
          value={formatValue(wordsWritten)}
          component={
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <Info className="h-4 w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent className="bg-white text-gray-900 border-gray-200 shadow-md max-w-xs">
                  <p className="text-sm">
                    Note that this data is not collected for uploaded worksheets and recordings.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          }
        />

        {/* 4. # of Minutes Writing */}
        <MetricCard
          className="bg-gradient-primary"
          Icon={Clock}
          iconClassName="text-primary"
          iconWrapperClassName="bg-secondary-50"
          description="# of Minutes Writing"
          value={formatValue(minutesWriting)}
          component={
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <Info className="h-4 w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent className="bg-white text-gray-900 border-gray-200 shadow-md max-w-xs">
                  <p className="text-sm">
                    Note that this data is not collected for uploaded worksheets and recordings.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          }
        />
      </div>
    </div>
  )
}
