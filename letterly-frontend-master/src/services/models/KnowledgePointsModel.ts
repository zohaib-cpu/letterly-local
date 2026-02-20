import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class KnowledgePointsModel extends ApiModel<typeof api.getKnowledgePoints> {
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
}
