import { api } from 'services/api'
import { ApiModel } from './ApiModel'
import { EnumDto } from '../LetterlyApi'

export class AdminFiltersAssignmentsModel extends ApiModel<typeof api.getAdminFiltersAssignments> {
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

  get assignmentsSelectOptions() {
    if (!this.rawData.data) return []

    return this.rawData.data.map((item: EnumDto) => ({
      label: item.name,
      value: item.id,
      id: item.id
    }))
  }
}
