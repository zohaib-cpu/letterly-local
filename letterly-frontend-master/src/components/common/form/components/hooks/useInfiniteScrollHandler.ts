import { useInfiniteScroll } from '@/hooks/useInifiniteScroll'
import { FetchNextPageOptions } from '@tanstack/react-query'
import { useCallback } from 'react'

export const useInfiniteScrollHandler = (
  onLoadMore?: (options?: FetchNextPageOptions) => Promise<unknown>,
  isEnabled = false,
  isLoading = false,
  hasMore = false
) => {
  const handleInfiniteScroll = useCallback(() => {
    if (onLoadMore) {
      onLoadMore()
    }
  }, [onLoadMore])

  const lastElementRef = useInfiniteScroll({
    isEnabled,
    isLoading,
    hasMore,
    onLoadMore: handleInfiniteScroll
  })

  return lastElementRef
}
