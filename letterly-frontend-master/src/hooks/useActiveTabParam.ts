import { useSearchParams } from 'next/navigation'

export function useActiveTabParam(): { activeTab: string } {
  const searchParams = useSearchParams()
  const activeTab = searchParams.get('activeTab')

  return {
    activeTab: String(activeTab)
  }
}
