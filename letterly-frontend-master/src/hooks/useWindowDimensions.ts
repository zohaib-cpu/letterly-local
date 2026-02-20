import { useEffect, useState } from 'react'
import { debounce } from 'lodash'

interface WindowDimensions {
  width: number | undefined
  height: number | undefined
}

export const useWindowDimensions = (): WindowDimensions => {
  const [windowDimensions, setWindowDimensions] = useState<WindowDimensions>({
    width: undefined,
    height: undefined
  })

  useEffect(() => {
    const handleResize = (): void => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    // Todo remove lodash after tests
    const debouncedHandleResize = debounce(handleResize, 250)

    if (typeof window !== 'undefined') {
      handleResize()

      window.addEventListener('resize', debouncedHandleResize)

      return () => {
        window.removeEventListener('resize', debouncedHandleResize)
        debouncedHandleResize.cancel()
      }
    }

    return undefined
  }, [])

  return windowDimensions
}
