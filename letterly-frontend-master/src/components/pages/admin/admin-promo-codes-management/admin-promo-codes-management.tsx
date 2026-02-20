import { TablePromoCodes } from './partials/table-promo-codes'
import { FiltersPromoCodesHeader } from './partials/filters-promo-codes-header'

export const AdminPromoCodesManagement = () => {
  return (
    <>
      <FiltersPromoCodesHeader />
      <TablePromoCodes />
    </>
  )
}
