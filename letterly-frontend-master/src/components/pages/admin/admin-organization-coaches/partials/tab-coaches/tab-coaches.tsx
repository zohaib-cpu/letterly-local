import { FiltersCoaches } from '@/components/pages/admin/admin-organization-coaches/partials/tab-coaches/partials/filters-coaches'
import { TableCoaches } from '@/components/pages/admin/admin-organization-coaches/partials/tab-coaches/partials/table-coaches'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const TabCoaches = () => {
  const filterProps = useFiltersContext()

  return (
    <>
      <FiltersCoaches {...filterProps} />
      <TableCoaches {...filterProps} />
    </>
  )
}
