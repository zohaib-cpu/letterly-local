import React from 'react'
import { Button } from '@/components/ui/button'
import { CALENDAR_SETTINGS, INSIGHTS_PERIOD_OPTIONS } from '../consts'
import { useInsightsContext } from '../context/context/insights-context'
import { Calendar } from '@/components/ui/calendar'
import { CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { useInsightsPeriodSelection } from '../hooks/useInsightsSelectionPeriod'
import { cn } from '@/utils/cn'

export const FiltersPeriod = () => {
  const { insightsDataPeriod } = useInsightsContext()
  const {
    selectedPeriod,
    handlePeriodChange,
    calendarDate,
    handleCalendarSelect,
    disabledDays,
    handlePreviousWeek,
    handleNextWeek,
    getWeekDisplayText,
    canGoToPreviousWeek,
    canGoToNextWeek,
    setSelectedPeriod
  } = useInsightsPeriodSelection()

  return (
    <React.Fragment>
      <h2 className="text-base font-normal text-gray-600 my-5">Progress</h2>
      <div className="space-y-6 mb-6">
        {/* Week Navigation */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-1">
            <Button
              variant="outlined"
              size="icon"
              onClick={handlePreviousWeek}
              disabled={!canGoToPreviousWeek}
              className="h-9 w-9 flex items-center justify-center"
              id="previous-week-button"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex-1 text-center">
              <span className="text-base font-medium text-gray-900">{getWeekDisplayText()}</span>
            </div>
            <Button
              variant="outlined"
              size="icon"
              onClick={handleNextWeek}
              disabled={!canGoToNextWeek}
              className="h-9 w-9 flex items-center justify-center"
              id="next-week-button"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Button
            variant={
              selectedPeriod === INSIGHTS_PERIOD_OPTIONS.CUSTOM_PERIOD ? 'default' : 'outlined'
            }
            onClick={() => {
              if (selectedPeriod === INSIGHTS_PERIOD_OPTIONS.CUSTOM_PERIOD) {
                // Toggle off if already selected - reset to week navigation
                setSelectedPeriod(null)
              } else {
                handlePeriodChange(INSIGHTS_PERIOD_OPTIONS.CUSTOM_PERIOD)
              }
            }}
            className="flex items-center gap-2"
          >
            <CalendarIcon className="h-4 w-4" />
            Custom Period
          </Button>
        </div>
        {selectedPeriod === INSIGHTS_PERIOD_OPTIONS.CUSTOM_PERIOD && (
          <Card className="w-full pt-4">
            <div className="flex justify-center">
              <Calendar
                initialFocus
                mode="range"
                variant="range"
                defaultMonth={
                  typeof insightsDataPeriod.startDate === 'string'
                    ? undefined
                    : insightsDataPeriod.startDate
                }
                selected={calendarDate}
                onSelect={handleCalendarSelect}
                numberOfMonths={CALENDAR_SETTINGS.NUMBER_OF_MONTHS}
                weekStartsOn={CALENDAR_SETTINGS.WEEK_STARTS_ON}
                disabled={disabledDays}
              />
            </div>
          </Card>
        )}
      </div>
    </React.Fragment>
  )
}
