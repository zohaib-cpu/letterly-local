import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { ClassDto } from '../LetterlyApi'

export class AvailableUserClassesModel extends ApiModel<typeof api.getAvailableUserClasses> {
  get rawData() {
    return this.resource.data
  }

  get meta() {
    // @ts-expect-error - api?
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

  get availableClassesSelectOptions() {
    // @ts-expect-error - api?
    if (!this.rawData.data) return []

    // @ts-expect-error - api?
    return this.rawData.data.map((item: ClassDto) => ({
      label: item.className,
      value: item.id,
      id: item.id
    }))
  }
}
