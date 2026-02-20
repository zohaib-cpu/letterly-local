import { useWindowDimensions } from './useWindowDimensions'

export const useBreakpoint = (breakpoint: number): boolean => {
  const { width } = useWindowDimensions()
  return width ? width < breakpoint : false
}
