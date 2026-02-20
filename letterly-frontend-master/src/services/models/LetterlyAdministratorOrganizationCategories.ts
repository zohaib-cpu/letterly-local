import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { OrganizationCategoryDto } from '../LetterlyApi'

export class LetterlyAdministratorOrganizationCategoriesModel extends ApiModel<
  typeof api.getLetterlyAdministratorOrganizationCategories
> {
  get rawData() {
    return this.resource.data
  }
  get meta() {
    return this.rawData.meta
  }

  get totalPages() {
    if (!this.meta.pageCount) {
      return 1
    }

    return this.meta.pageCount
  }

  get totalRecords() {
    if (!this.meta.itemCount) {
      return 0
    }

    return this.meta.itemCount
  }

  get categoriesSelectOptions() {
    if (!this.rawData.data) return []

    return this.rawData.data.map((item: OrganizationCategoryDto) => ({
      label: item.organizationCategoryName,
      value: item.id,
      id: item.id
    }))
  }
}
