import { api } from 'services/api'
import { ApiModel } from './ApiModel'

export class AdminCoachesModel extends ApiModel<typeof api.getAdminCoaches> {
  get rawData() {
    return this.resource.data
  }

  get meta() {
    // @ts-expect-error -- api type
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

  get coachesSelectOptions() {
    // @ts-expect-error -- types
    if (!this.rawData.data) return []

    // @ts-expect-error -- types
    return this.rawData.data.map((coach: any) => ({
      label: coach.fullUserName,
      value: coach.id,
      id: coach.id
    }))
  }
}
