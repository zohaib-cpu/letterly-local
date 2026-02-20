import React, { useMemo, useState } from 'react'
import { useInsightsContext } from '../../context/context/insights-context'
import { useDateMatrix } from '../../hooks/useDateMatrix'
import type { DateMark } from '../../types'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { useScope } from '@/hooks/useScope'
import { CoachReportMatrixSlider } from './coach-report-matrix-slider'
import { StudentReportMatrixSlider } from './student-report-matrix-slider'
import { useOrganization } from '@/hooks/useOrganization'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'
import { useStudentInsightsRubrics } from '@/services/query/useStudentInsightsRubrics'
import { useCoachInsightsRubrics } from '@/services/query/useCoachInsightsRubrics'
import { getValidDate } from '../../utils/utils'
import { formatTimezoneDate } from '@/utils/format-timezone-date'

export const ReportMatrix: React.FC = () => {
  const [noProgressFlag, setNoProgressFlag] = useState<boolean>(true) // Default ON
  const { insightsDataPeriod, insightsClasses, insightsStudents } = useInsightsContext()
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { isStudentScope, isParentScope, isCoachScope, isAdminScope } = useScope()

  // Check if rubrics data is available to determine if we should show the matrix
  const studentQueryParams = {
    classIds: insightsClasses,
    dateFrom: formatTimezoneDate(getValidDate(insightsDataPeriod?.startDate), false),
    dateTo: formatTimezoneDate(getValidDate(insightsDataPeriod?.endDate), true)
  }

  const coachQueryParams = {
    classIds: insightsClasses,
    dateFrom: formatTimezoneDate(getValidDate(insightsDataPeriod?.startDate), false),
    dateTo: formatTimezoneDate(getValidDate(insightsDataPeriod?.endDate), true),
    studentIds: insightsStudents
  }

  const studentRubricsData = useStudentInsightsRubrics(
    [organization, studentQueryParams, { headers: parentHeaders }],
    {
      enabled: Boolean(
        (isStudentScope || isParentScope || isAdminScope) &&
          insightsDataPeriod?.startDate &&
          insightsDataPeriod?.endDate
      )
    }
  )

  const coachRubricsData = useCoachInsightsRubrics([organization, coachQueryParams], {
    enabled: Boolean(isCoachScope && insightsDataPeriod?.startDate && insightsDataPeriod?.endDate)
  })

  // Determine if we should hide the matrix (no rubrics data available)
  // This should match the exact same logic as ReportGradesBase when hideZeroScores = true (default)
  const shouldHideMatrix = useMemo(() => {
    let rubricGroups: any[] = []

    if (isStudentScope || isParentScope || isAdminScope) {
      const { data, isError, isPending } = studentRubricsData
      if (isPending) return false // Don't hide while loading
      if (isError) return true
      if (!data || !data.rawData) return true
      rubricGroups = data.rawData as any[]
    }

    if (isCoachScope) {
      const { data, isError, isPending } = coachRubricsData
      if (isPending) return false // Don't hide while loading
      if (isError) return true
      if (!data || !data.rawData) return true
      rubricGroups = data.rawData as any[]
    }

    // Process groups the same way as ReportGradesBase does (with hideZeroScores = true by default)
    if (!rubricGroups || rubricGroups.length === 0) return true

    const hideZeroScores = true // Default value in ReportGradesBase

    // Remove duplicates and filter zero scores (same as ReportGradesBase)
    const processedGroups = rubricGroups
      .map((group) => {
        const seenRubricNames = new Set<string>()
        const uniqueRubrics = (group.rubrics || []).filter((rubric: any) => {
          const key = rubric.rubricTypeName
          if (seenRubricNames.has(key)) {
            return false
          }
          seenRubricNames.add(key)
          return true
        })

        // Filter out zero scores if toggle is ON (default true)
        const filteredRubrics = hideZeroScores
          ? uniqueRubrics.filter((rubric: any) => {
              const lastGrade = rubric.lastGrade ?? 0
              return lastGrade > 0
            })
          : uniqueRubrics

        return {
          ...group,
          rubrics: filteredRubrics
        }
      })
      .filter((group) => {
        // Remove groups that have no rubrics after filtering (same logic as ReportGradesBase)
        const totalGradeRubric = group.rubrics?.find((rubric: any) => rubric.totalGrade === true)
        const contentRubrics = group.rubrics?.filter((rubric: any) => !rubric.totalGrade) || []

        // Keep group if it has a total grade rubric with score > 0, or has content rubrics
        if (totalGradeRubric) {
          const totalGrade = totalGradeRubric.lastGrade ?? 0
          if (hideZeroScores && totalGrade === 0) {
            return false
          }
        }

        return (
          contentRubrics.length > 0 ||
          (totalGradeRubric && (!hideZeroScores || (totalGradeRubric.lastGrade ?? 0) > 0))
        )
      })

    // Hide if no processed groups remain (same condition as ReportGradesBase)
    return processedGroups.length === 0
  }, [
    isStudentScope,
    isParentScope,
    isAdminScope,
    isCoachScope,
    studentRubricsData,
    coachRubricsData
  ])

  const { marks, totalSlides } = useDateMatrix({
    startDate: insightsDataPeriod.startDate || null,
    endDate: insightsDataPeriod.endDate || null
  })

  const selectedMark = useMemo<DateMark | null>(() => {
    const indices = Object.keys(marks)
      .map((key) => parseInt(key, 10))
      .sort((a, b) => a - b)

    if (indices.length === 0) return null

    const lastIndex = indices[indices.length - 1]
    return marks[lastIndex] as DateMark
  }, [marks])

  if (totalSlides === 0 || !selectedMark) return null

  // Hide matrix if no rubrics data is available
  if (shouldHideMatrix) return null

  const handleActiveToggle = (checked: boolean) => {
    setNoProgressFlag(checked)
  }

  return (
    <div className="max-w-full">
      <h2 className="text-base font-medium text-gray-600 mb-2">Skills Matrix</h2>
      <div className="flex gap-2 items-center mb-4">
        <Switch
          checked={noProgressFlag}
          onCheckedChange={handleActiveToggle}
          id="skills-no-progress"
        />
        <Label htmlFor="skills-no-progress" className="text-sm text-gray-500 cursor-pointer">
          Hide all skills with no progress
        </Label>
      </div>
      {(isStudentScope || isParentScope || isAdminScope) && (
        <StudentReportMatrixSlider hideEmptyValues={noProgressFlag} selectedMark={selectedMark} />
      )}
      {isCoachScope && (
        <CoachReportMatrixSlider hideEmptyValues={noProgressFlag} selectedMark={selectedMark} />
      )}
    </div>
  )
}
