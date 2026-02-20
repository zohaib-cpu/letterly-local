import React from 'react'
import { useParentChildDetails } from '../../../../../../hooks/useParentChildDetails'
import { useScope } from '../../../../../../hooks/useScope'
import Insight from './insight'
import { Button } from 'components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext
} from '@/components/ui/carousel'
import { EllipseDecoration } from '@/components/common/decoration'
import { Routes } from '@/data/routes'
import Link from 'next/link'
import { useOrganization } from '@/hooks/useOrganization'
import { useStudentInsightsStatistics } from '@/services/query/useStudentInsightsStatistics'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { ViewLoadingInformationCards } from '@/components/common/view-loading/view-loading-information-cards'
import { getLast30DaysRange } from '@/components/common/insights/utils/utils'
import { INSIGHTS_CONFIG, STYLE_PATTERNS } from '../../consts'

export default function MyInsights() {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { currentScope } = useScope()
  const { startDate, endDate } = getLast30DaysRange()
  const { data, isPending, isError, error } = useStudentInsightsStatistics([
    organization,
    {
      dateTo: endDate,
      dateFrom: startDate
    },
    { headers: parentHeaders }
  ])

  if (isPending) {
    return <ViewLoadingInformationCards />
  }

  if (isError) {
    return catchAxiosError(error)
  }

  const insights = INSIGHTS_CONFIG.filter((config) => data.rawData[config.key] !== null).map(
    (config, index) => {
      const stylePattern = STYLE_PATTERNS[index % 3]
      return {
        ...config,
        ...stylePattern,
        value: config.format(data.rawData[config.key])
      }
    }
  )

  return (
    <section className="w-full">
      <div className="flex gap-4 justify-between items-start flex-wrap mb-3">
        <div>
          <h2 className="text-base font-bold">My Insights</h2>
          <p className="text-sm">Over the Last 30 Days</p>
        </div>
        <Button variant="secondary" size="secondary">
          <Link href={`${currentScope}${Routes.CURRENT_SCOPE_INSIGHTS}`}>See All Insights</Link>
        </Button>
      </div>
      <div className="relative overflow-hidden">
        <Carousel
          className="w-full"
          opts={{
            align: 'start',
            loop: false,
            containScroll: 'trimSnaps'
          }}
        >
          <CarouselContent className="-ml-4">
            {insights.map((insight) => {
              const IconComponent = insight.icon
              return (
                <CarouselItem key={insight.key} className="pl-4 basis-1/2 md:basis-[calc(100%/3)]">
                  <Insight
                    className={`${insight.gradientClass} h-full`}
                    decoration={<EllipseDecoration className={insight.decorationClass} />}
                    icon={
                      <div className="p-5 rounded-full" style={{ backgroundColor: insight.iconBg }}>
                        <IconComponent style={{ color: insight.iconColor }} />
                      </div>
                    }
                    description={insight.description}
                    value={insight.value}
                  />
                </CarouselItem>
              )
            })}
          </CarouselContent>
          <div className="flex items-center gap-2 mt-4">
            <CarouselPrevious className="translate-x-0 translate-y-0 static border-primary" />
            <CarouselNext className="translate-x-0 translate-y-0 static border-primary" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
