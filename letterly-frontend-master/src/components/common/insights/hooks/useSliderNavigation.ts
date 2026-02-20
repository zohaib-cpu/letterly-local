import { useState, useEffect } from 'react'

interface SliderNavigationProps {
  totalSlides: number
  visibleSlides: number
  initialIndex?: number
}

export const useSliderNavigation = ({
  totalSlides,
  visibleSlides,
  initialIndex = -1
}: SliderNavigationProps) => {
  const [visibleStartIndex, setVisibleStartIndex] = useState(0)
  const [sliderValue, setSliderValue] = useState(0)

  useEffect(() => {
    const newStartIndex =
      initialIndex >= 0 ? initialIndex : Math.max(0, totalSlides - visibleSlides)
    setVisibleStartIndex(newStartIndex)
    setSliderValue(totalSlides - 1)
  }, [totalSlides, visibleSlides, initialIndex])

  const handleChange = (value: number | number[]) => {
    const newValue = Array.isArray(value) ? value[0] : value
    setSliderValue(newValue)
  }

  const canScrollPrev = visibleStartIndex > 0
  const canScrollNext = visibleStartIndex + visibleSlides < totalSlides

  const handleScroll = (direction: 'prev' | 'next') => {
    if (direction === 'prev' && canScrollPrev) {
      setVisibleStartIndex((prev) => {
        const newIndex = Math.max(0, prev - 1)
        setSliderValue(newIndex)
        return newIndex
      })
    } else if (direction === 'next' && canScrollNext) {
      setVisibleStartIndex((prev) => {
        const newIndex = Math.min(totalSlides - visibleSlides, prev + 1)
        setSliderValue(Math.min(newIndex + visibleSlides - 1, totalSlides - 1))
        return newIndex
      })
    }
  }

  return {
    visibleStartIndex,
    sliderValue,
    handleChange,
    canScrollPrev,
    canScrollNext,
    handleScroll
  }
}
