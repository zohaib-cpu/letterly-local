import { useSearchParams, useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

interface UseUrlStateConfig<T> {
  param: string
  initialValue?: T
  replace?: boolean
  onChange?: (value: T) => void
}

export function useUrlState<T extends string | number | boolean>({
  param,
  initialValue,
  replace = true,
  onChange
}: UseUrlStateConfig<T>) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const didInitialize = useRef(false)
  const [value, setValue] = useState<T | undefined>(initialValue)

  useEffect(() => {
    if (didInitialize.current) {
      return
    }

    const urlValue = searchParams.get(param)

    if (urlValue !== null) {
      setValue(urlValue as T)
      onChange?.(urlValue as T)
    } else if (initialValue === undefined || initialValue === null) {
      const newSearchParams = new URLSearchParams(searchParams.toString())
      newSearchParams.delete(param)
      const newPath = `${window.location.pathname}${
        newSearchParams.toString() ? `?${newSearchParams.toString()}` : ''
      }`
      router.replace(newPath, { scroll: false })
    }

    didInitialize.current = true
  }, [param, searchParams, onChange, initialValue, router])

  const updateValue = useCallback(
    (newValue: T | undefined | null) => {
      setValue(newValue as T)
      onChange?.(newValue as T)

      const newSearchParams = new URLSearchParams(searchParams.toString())

      if (newValue === undefined || newValue === null || String(newValue) === 'undefined') {
        newSearchParams.delete(param)
      } else {
        newSearchParams.set(param, String(newValue))
      }

      const newPath = `${window.location.pathname}${
        newSearchParams.toString() ? `?${newSearchParams.toString()}` : ''
      }`

      if (replace) {
        router.replace(newPath, { scroll: false })
      } else {
        router.push(newPath, { scroll: false })
      }
    },
    [router, searchParams, param, onChange, replace]
  )

  return [value, updateValue] as const
}
