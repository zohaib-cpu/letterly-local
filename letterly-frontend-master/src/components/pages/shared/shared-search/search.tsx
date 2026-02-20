'use client'

import { useScope } from '../../../../hooks/useScope'
import { SearchCommon } from './partials/search-common'

export const Search = () => {
  const { currentUserType } = useScope()

  switch (currentUserType) {
    case 'STUDENT':
      return <SearchCommon />
    case 'COACH':
      // TODO: z design wynika, ze to jest to samo - pytanie czy docelowo tak bedzie?
      return <SearchCommon />
    default:
      return
  }
}
