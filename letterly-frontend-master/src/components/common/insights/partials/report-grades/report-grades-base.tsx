import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingBanner } from '@/components/common/view-loading/view-loading-banner'
import SkillBar from './skill-bar'
import { GroupedStatisticRubricDto } from '@/services/LetterlyApi'
import { UseQueryResult } from '@tanstack/react-query'
import { CoachInsightsRubricsModel } from '@/services/models/CoachInsightsRubricsModel'
import { StudentInsightsRubricsModel } from '@/services/models/StudentInsightsRubricsModel'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { HeaderSkillBar } from './header-skill-bar'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

type RubricsModel = CoachInsightsRubricsModel | StudentInsightsRubricsModel

interface ReportGradesBaseProps<T extends RubricsModel> {
  rubricsData: UseQueryResult<T, unknown>
}

const formatGrade = (value: number | null | undefined): string => {
  if (value === null || value === undefined || value === 0) {
    return 'NA'
  }
  return `${value}%`
}

export const ReportGradesBase = <T extends RubricsModel>({
  rubricsData
}: ReportGradesBaseProps<T>) => {
  const { data, isError, error, isPending } = rubricsData
  const [hideZeroScores, setHideZeroScores] = useState<boolean>(true) // Default ON

  // @ts-expect-error - type?
  const rubricGroups: GroupedStatisticRubricDto[] = data?.rawData || []

  // Remove duplicates and filter zero scores if toggle is ON
  const processedRubricGroups = useMemo(() => {
    if (!rubricGroups || rubricGroups.length === 0) {
      return []
    }
    return rubricGroups
      .map((group) => {
        // Remove duplicates based on rubricTypeName
        const seenRubricNames = new Set<string>()
        const uniqueRubrics = group.rubrics.filter((rubric) => {
          const key = rubric.rubricTypeName
          if (seenRubricNames.has(key)) {
            return false
          }
          seenRubricNames.add(key)
          return true
        })

        // Filter out zero scores if toggle is ON
        const filteredRubrics = hideZeroScores
          ? uniqueRubrics.filter((rubric) => {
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
        // Remove groups that have no rubrics after filtering
        const totalGradeRubric = group.rubrics.find((rubric) => rubric.totalGrade === true)
        const contentRubrics = group.rubrics.filter((rubric) => !rubric.totalGrade)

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
  }, [rubricGroups, hideZeroScores])

  if (isPending) {
    return <ViewLoadingBanner />
  }

  if (isError) {
    return <ViewError error={error instanceof Error ? error : new Error('Unknown error')} />
  }

  if (!data || !data.rawData || processedRubricGroups.length === 0) {
    return (
      <div className="w-full border border-gray-200 shadow-sm my-4 rounded-lg bg-white p-6">
        <div className="text-center py-8">
          <p className="text-gray-600 text-base">No grade data available for this period.</p>
          <p className="text-gray-500 text-sm mt-2">
            Grades will appear here once assignments are graded.
          </p>
        </div>
      </div>
    )
  }

  return (
    <Card className="w-full border border-gray-200 shadow-sm my-4">
      <CardHeader className="pb-3 border-b border-gray-100">
        <div className="flex flex-col space-y-1.5">
          <h2 className="text-lg font-semibold text-gray-900">Grade Report</h2>
          <div className="flex gap-2 items-center">
            <Switch
              checked={hideZeroScores}
              onCheckedChange={setHideZeroScores}
              id="hide-zero-scores"
            />
            <Label htmlFor="hide-zero-scores" className="text-sm text-gray-500 cursor-pointer">
              Hide all scores with 0%
            </Label>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Accordion type="single" collapsible className="w-full">
          {processedRubricGroups.map((group, groupIndex) => {
            // Find the total grade rubric for this group
            const totalGradeRubric = group.rubrics.find((rubric) => rubric.totalGrade === true)
            // Filter out non-total grade rubrics for the content
            const contentRubrics = group.rubrics.filter((rubric) => !rubric.totalGrade)

            return (
              <AccordionItem
                key={groupIndex}
                value={`item-${groupIndex}`}
                className="border-b border-gray-200 last:border-0"
              >
                <AccordionTrigger className="px-4 py-3 hover:bg-gray-50 data-[state=open]:bg-gray-50 transition-colors group">
                  <div className="flex flex-col w-full">
                    <div className="flex justify-between items-center w-full">
                      <span className="font-semibold text-base text-gray-900">
                        {group.rubricName}
                      </span>
                    </div>
                    {totalGradeRubric && (
                      <div className="w-full mt-1 mb-1">
                        <HeaderSkillBar
                          name={totalGradeRubric.rubricTypeName}
                          value={formatGrade(totalGradeRubric.lastGrade)}
                          average={formatGrade(totalGradeRubric.avgLastGrade)}
                        />
                      </div>
                    )}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 py-3 bg-gray-50 border-t border-gray-100">
                  <div className="space-y-4">
                    {contentRubrics.map((rubric, rubricIndex) => (
                      <SkillBar
                        key={rubricIndex}
                        name={rubric.rubricTypeName}
                        value={formatGrade(rubric.lastGrade)}
                        average={formatGrade(rubric.avgLastGrade)}
                      />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </CardContent>
    </Card>
  )
}
