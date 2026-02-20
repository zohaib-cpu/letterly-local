'use client'

import { QueryClientProvider, useIsFetching } from '@tanstack/react-query'
import { queryClient } from 'lib/query-client'
import React from 'react'
import { Loading } from '../components/common/loading/loading'

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <FetchingLoading />
    </QueryClientProvider>
  )
}

export function FetchingLoading() {
  // Probably some queryKeys should be excluded
  const isFetching = useIsFetching()

  if (!isFetching) {
    return null
  }

  return <Loading />
}
