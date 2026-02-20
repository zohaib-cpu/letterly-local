export interface UrlParam {
  name: string
  value: string
}

type NavigationType = 'push' | 'replace'

export const urlParamsHelper = {
  updateUrl: (
    params: UrlParam[],
    router: any,
    isWindowLocationSearch: boolean,
    options?: {
      navigationType?: NavigationType
      scroll?: boolean
    }
  ) => {
    const { navigationType = 'push', scroll = false } = options || {}
    const currentParams = new URLSearchParams(
      isWindowLocationSearch ? window.location.search : undefined
    )

    params.forEach(({ name, value }) => {
      const currentValue = currentParams.get(name)
      const newValue = value.toString()

      if (currentValue !== newValue) {
        currentParams.set(name, newValue)
      }
    })

    const pathname = window.location.pathname
    const queryString = currentParams.toString()
    const newUrl = queryString ? `${pathname}?${queryString}` : pathname

    if (navigationType === 'push') {
      router.push(newUrl, { scroll })
    } else {
      router.replace(newUrl, { scroll })
    }

    return newUrl
  },

  removeParams: (
    params: UrlParam[],
    router: any,
    options?: {
      navigationType?: NavigationType
      scroll?: boolean
    }
  ) => {
    const { navigationType = 'push', scroll = false } = options || {}
    const currentParams = new URLSearchParams(window.location.search)

    params.forEach(({ name }) => {
      if (currentParams.has(name)) {
        currentParams.delete(name)
      }
    })

    const pathname = window.location.pathname
    const queryString = currentParams.toString()
    const newUrl = queryString ? `${pathname}?${queryString}` : pathname

    if (navigationType === 'push') {
      router.push(newUrl, { scroll })
    } else {
      router.replace(newUrl, { scroll })
    }

    return newUrl
  },

  checkIfParamsMatch: (params: UrlParam[]) => {
    const searchParams = new URLSearchParams(window.location.search)
    return params.every(({ name, value }) => searchParams.get(name) === value.toString())
  }
}
