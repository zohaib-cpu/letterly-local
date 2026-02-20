import { URL_PARAMS } from '@/data/url-params'

export const FILTER_CONFIG = {
  params: {
    search: URL_PARAMS.SEARCH,
    page: URL_PARAMS.PAGE,
    take: URL_PARAMS.LIMIT,
    activeTab: URL_PARAMS.ACTIVE_TAB
  },
  defaults: {
    page: 1,
    take: 10,
    minSearchLength: 3
  },
  excluded: {
    initial: [URL_PARAMS.SEARCH, URL_PARAMS.LIMIT, URL_PARAMS.PAGE, URL_PARAMS.ACTIVE_TAB],
    reset: [URL_PARAMS.SEARCH, URL_PARAMS.LIMIT, URL_PARAMS.ACTIVE_TAB]
  }
}
