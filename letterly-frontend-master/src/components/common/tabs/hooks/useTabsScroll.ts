import { useState, useRef, useEffect, useCallback } from 'react'

export const useTabsScroll = (isEnabled: boolean) => {
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false)
  const [canScrollRight, setCanScrollRight] = useState<boolean>(false)
  const [needsScrolling, setNeedsScrolling] = useState<boolean>(false)
  const tabsListRef = useRef<HTMLDivElement>(null)

  const checkScrollability = useCallback(() => {
    if (tabsListRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabsListRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1)
      setNeedsScrolling(scrollWidth > clientWidth)
    }
  }, [])

  useEffect(() => {
    if (!isEnabled) return

    checkScrollability()
    window.addEventListener('resize', checkScrollability)
    return () => window.removeEventListener('resize', checkScrollability)
  }, [isEnabled, checkScrollability])

  const scroll = useCallback(
    (direction: 'left' | 'right') => {
      if (tabsListRef.current) {
        const scrollAmount = tabsListRef.current.clientWidth / 2
        tabsListRef.current.scrollBy({
          left: direction === 'left' ? -scrollAmount : scrollAmount,
          behavior: 'smooth'
        })
      }
    },
    [checkScrollability]
  )

  return {
    tabsListRef,
    canScrollLeft,
    canScrollRight,
    needsScrolling,
    checkScrollability,
    scroll
  }
}
