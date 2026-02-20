import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { RubricNameDto } from '../LetterlyApi'

export class LetterlyAdministratorOrganizationsRubricNamesModel extends ApiModel<
  typeof api.getLetterlyAdministratorOrganizationsRubricNames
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

  get rubricNamesSelectOptions() {
    if (!this.rawData.data) return []

    return this.rawData.data.map((item: RubricNameDto) => ({
      label: item.rubricName,
      value: item.id,
      id: item.id
    }))
  }
}
