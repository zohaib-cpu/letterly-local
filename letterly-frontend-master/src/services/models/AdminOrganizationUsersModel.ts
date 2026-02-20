import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class AdminOrganizationUsersModel extends ApiModel<typeof api.getAdminOrganizationUsers> {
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

  get parentsSelectOptions() {
    if (!this.rawData.data) return []

    return this.rawData.data.map((parent: any) => ({
      label: parent.fullUserName,
      value: parent.id,
      id: parent.id
    }))
  }
}
