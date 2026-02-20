'use client'

import React from 'react'
import MetricsDashboard from './partials/metrics-dashboard'
import { DashboardInformation } from './partials/dashboard-information'

export const LetterlyAdministratorDashboard: React.FC = () => {
  return (
    <>
      <DashboardInformation />
      <MetricsDashboard />
    </>
  )
}
