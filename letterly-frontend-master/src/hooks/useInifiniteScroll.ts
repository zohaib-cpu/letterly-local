import { useCallback, useRef } from 'react'

interface InfiniteScrollConfig {
  isEnabled: boolean
  isLoading: boolean
  hasMore: boolean
  onLoadMore: () => void
}

export const useInfiniteScroll = ({
  isEnabled,
  isLoading,
  hasMore,
  onLoadMore
}: InfiniteScrollConfig) => {
  const observer = useRef<IntersectionObserver | null>(null)

  return useCallback(
    (node: Element | null) => {
      if (!isEnabled || isLoading || !hasMore) return

      if (observer.current) observer.current.disconnect()

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          onLoadMore()
        }
      })

      if (node) observer.current.observe(node)
    },
    [isEnabled, isLoading, hasMore, onLoadMore]
  )
}
