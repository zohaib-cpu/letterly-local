import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { urlParamsHelper } from '@/utils/url-param-helper'
import { TabProps } from '../tabs'

type UseTabsProps = {
  tabs: TabProps[]
  paramName?: string
  initialDynamicParamValue?: string
  paramsToKeep?: string[]
}

export const useTabs = ({
  tabs,
  paramName,
  initialDynamicParamValue,
  paramsToKeep
}: UseTabsProps) => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const isInitialMount = useRef(true)
  const lastValue = useRef<string | null>(null)

  const visibleTabs = useMemo(() => {
    return tabs.filter((tab) => !tab.hidden)
  }, [tabs])

  const findValidTab = useCallback(
    (currentParam?: string | null): string => {
      const availableTabs = visibleTabs.filter((tab) => !tab.isDisabled)

      if (!availableTabs.length) {
        return ''
      }

      // check if passed value is ok
      if (currentParam && availableTabs.some((tab) => tab.id === currentParam)) {
        return currentParam
      }

      // case initialDynamicParamValue..
      if (
        initialDynamicParamValue &&
        availableTabs.some((tab) => tab.id === initialDynamicParamValue)
      ) {
        return initialDynamicParamValue
      }

      // fallback tab
      return availableTabs[0].id
    },
    [visibleTabs, initialDynamicParamValue]
  )

  const [localActiveTab, setLocalActiveTab] = useState(() => {
    return findValidTab(initialDynamicParamValue)
  })

  const activeTab = useMemo(() => {
    if (!paramName) {
      return localActiveTab
    }

    const urlParam = searchParams.get(paramName)
    return findValidTab(urlParam)
  }, [paramName, searchParams, findValidTab, localActiveTab])

  const updateUrl = useCallback(
    (newValue: string) => {
      if (!paramName) return

      lastValue.current = newValue

      const existingParams = Array.from(searchParams.entries())
        .filter(([key]) => {
          return key !== paramName && (!paramsToKeep || paramsToKeep.includes(key))
        })
        .map(([key, value]) => ({ name: key, value }))

      urlParamsHelper.updateUrl(
        [...existingParams, { name: paramName, value: newValue }],
        router,
        false,
        {
          navigationType: 'replace',
          scroll: false
        }
      )
    },
    [paramName, router, searchParams, paramsToKeep]
  )

  useEffect(() => {
    if (!paramName || !isInitialMount.current) return
    isInitialMount.current = false

    const urlParam = searchParams.get(paramName)
    if (!urlParam && activeTab) {
      updateUrl(activeTab)
    }
  }, [paramName, activeTab, updateUrl, searchParams])

  const handleTabChange = useCallback(
    (newValue: string) => {
      const validTab = findValidTab(newValue)
      if (!validTab) return

      if (paramName) {
        updateUrl(validTab)
      } else {
        setLocalActiveTab(validTab)
      }
    },
    [paramName, findValidTab, updateUrl]
  )

  return {
    activeTab,
    visibleTabs,
    handleTabChange
  }
}
