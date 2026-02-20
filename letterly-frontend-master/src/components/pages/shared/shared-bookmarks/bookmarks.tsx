'use client'

import { useOrganization } from '@/hooks/useOrganization'
import { useBookmarks } from '@/services/query/useBookmarks'
import { BookmarksView } from './partials/bookmarks-view'
import React from 'react'
import Banner from '@/components/common/banner/banner'
import { useFiltersContext } from '../../../../context/filters/filters-provider'
import { ViewLoadingDashboard } from '../../../common/view-loading/view-loading-dashboard'

interface Props {
  collapsible?: boolean
}

export function Bookmarks({ collapsible }: Props) {
  const { organization } = useOrganization()

  const { search, setSearch } = useFiltersContext()
  const { data, isPending } = useBookmarks([organization], {
    refetchOnMount: 'always'
  })

  if (isPending) {
    return <ViewLoadingDashboard />
  }

  return (
    <>
      <Banner
        title="Bookmarks"
        description="Create bookmarks so Letterly can remember your favorite and frequently visited elements."
        fullWidth
      />
      <BookmarksView
        data={data?.rawData ?? []}
        collapsible={collapsible}
        removable
        setSearch={setSearch}
        search={search as string}
      />
    </>
  )
}
