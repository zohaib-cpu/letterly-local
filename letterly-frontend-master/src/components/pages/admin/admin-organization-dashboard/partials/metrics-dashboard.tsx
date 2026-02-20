'use client'

import {
  User2,
  Dock,
  FileText,
  Lightbulb,
  Notebook,
  SpellCheck,
  SquareUserRound,
  Users
} from 'lucide-react'
import { Routes } from '../../../../../data/routes'

import MetricCard, { MetricCardProps } from '../../../../common/metric-card/metric-card'
import { useAdminDashboard } from '@/services/query/useAdminDashboard'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingMetricCards } from '@/components/common/view-loading/view-loading-metric-cards'
import { useScope } from '@/hooks/useScope'

const MetricsDashboard = () => {
  const { organization } = useOrganization()
  const { currentScope } = useScope()
  const { data, isError, error, isPending } = useAdminDashboard([organization])

  if (isError) {
    return <ViewError error={error} />
  }

  if (isPending) {
    return <ViewLoadingMetricCards count={9} />
  }

  const metricsData: MetricCardProps[] = [
    {
      Icon: FileText,
      value: data.counts.classes,
      variant: 'admin',
      iconClassName: 'text-others-green',
      iconBgClassName: 'bg-others-green',
      description: 'Classes',
      link: {
        href: `${currentScope}${Routes.ADMIN_CLASSES}`,
        text: 'See all classes'
      }
    },
    {
      Icon: Lightbulb,
      value: data.counts.lessons,
      variant: 'admin',
      iconClassName: 'text-others-blue',
      iconBgClassName: 'bg-others-blue',
      description: 'Lessons',
      link: {
        href: `${currentScope}${Routes.LESSONS}`,
        text: 'See all lessons'
      }
    },
    {
      Icon: SpellCheck,
      value: data.counts.assignments,
      variant: 'admin',
      description: 'Assignments',
      iconClassName: 'text-others-yellow',
      iconBgClassName: 'bg-others-yellow',
      link: {
        href: `${currentScope}${Routes.ADMIN_ASSIGNMENTS}`,
        text: 'See All assignments'
      }
    },
    {
      Icon: User2,
      value: data.counts.students,
      variant: 'admin',
      description: 'Students',
      iconClassName: 'text-others-blue',
      iconBgClassName: 'bg-others-blue',
      link: {
        href: `${currentScope}${Routes.ADMIN_STUDENTS}`,
        text: 'See all students'
      }
    },
    {
      Icon: Users,
      value: data.counts.households,
      variant: 'admin',
      description: 'Households',
      iconClassName: 'text-others-teal',
      iconBgClassName: 'bg-others-teal'
    },
    {
      Icon: SquareUserRound,
      value: data.counts.coaches,
      variant: 'admin',
      description: 'Coaches',
      iconClassName: 'text-others-purple',
      iconBgClassName: 'bg-others-purple',
      link: {
        href: `${currentScope}${Routes.ADMIN_COACHES}`,
        text: 'See all coaches'
      }
    },
    {
      Icon: Notebook,
      value: data.counts.courses,
      variant: 'admin',
      description: 'Courses',
      iconClassName: 'text-others-orange',
      iconBgClassName: 'bg-others-orange'
    },
    {
      Icon: Dock,
      value: data.counts.programs,
      variant: 'admin',
      description: 'Programs',
      iconClassName: 'text-others-pink',
      iconBgClassName: 'bg-others-pink'
    }
  ]

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metricsData.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>
    </section>
  )
}

export default MetricsDashboard
