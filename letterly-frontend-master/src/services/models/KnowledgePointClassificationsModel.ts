import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { KnowledgePointClassificationDto } from '../LetterlyApi'

export class KnowledgePointClassificationsModel extends ApiModel<
  typeof api.getKnowledgePointClassifications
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

  get classificationFilters() {
    if (!this.rawData.data) return []

    return this.rawData.data.map((item: KnowledgePointClassificationDto) => ({
      label: item.knowledgePointClassificationName,
      id: item.id,
      value: item.id
    }))
  }

  get classificationSelectOptions() {
    if (!this.rawData.data) return []

    return this.rawData.data.map((item: KnowledgePointClassificationDto) => ({
      label: item.knowledgePointClassificationName,
      value: item.id,
      id: item.id
    }))
  }
}
