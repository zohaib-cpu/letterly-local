import { DependencyList, useEffect, useRef } from 'react'

/**
 * Intervally runs the given function
 */
export const useUntil = (
  condition: boolean,
  intervalCallback: () => Promise<void> | void,
  deps: DependencyList = [],
  interval = 1000 * 10, // 10s
  timeout = 1000 * 60 * 10 // 10min
) => {
  const intervalIdRef = useRef<NodeJS.Timeout>()
  const timeoutIdRef = useRef<NodeJS.Timeout>()

  const clrInterval = () => {
    if (intervalIdRef.current) {
      clearTimeout(intervalIdRef.current)
      intervalIdRef.current = undefined
    }
  }

  const clrTimeout = () => {
    if (timeoutIdRef.current) {
      clearTimeout(timeoutIdRef.current)
      timeoutIdRef.current = undefined
    }
  }

  const clrState = () => {
    clrInterval()
    clrTimeout()
  }

  useEffect(() => {
    if (condition) {
      if (!timeoutIdRef.current) {
        timeoutIdRef.current = setTimeout(() => {
          clrState()
        }, timeout)
      }

      intervalIdRef.current = setTimeout(async () => {
        await intervalCallback()
      }, interval)

      return () => {
        clrInterval()
      }
    } else {
      clrState()
    }
    return
  }, deps)
}
