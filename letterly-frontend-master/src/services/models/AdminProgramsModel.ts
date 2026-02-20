import { api } from 'services/api'
import { ApiModel } from './ApiModel'
import { ProgramDto } from '../LetterlyApi'

export class AdminProgramsModel extends ApiModel<typeof api.getAdminPrograms> {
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

  get programsSelectOptions() {
    if (!this.rawData) return []

    return this.rawData.data.map((item: ProgramDto) => ({
      label: item.programName,
      value: item.id,
      id: item.id
    }))
  }
}
