import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { KnowledgePointDto, KnowledgePointGroupedDto } from '../LetterlyApi'

export class KnowledgePointsGlobalModel extends ApiModel<typeof api.getKnowledgePointsGlobal> {
  get rawData() {
    return this.resource.data
  }

  get knowledgePointsSelectGroups() {
    // @ts-expect-error - api
    if (!this.rawData.data) return []

    // @ts-expect-error - api
    return this.rawData.data.map((item: KnowledgePointGroupedDto) => ({
      label: item.knowledgePointClassificationName,
      id: item.id
    }))
  }

  get knowledgePointsSelectOptions() {
    // @ts-expect-error - api
    if (!this.rawData.data) return []

    // @ts-expect-error - api
    return this.rawData.data.flatMap((item: KnowledgePointGroupedDto) =>
      // @ts-expect-error - api type
      item.knowledgePoints.map((option: KnowledgePointDto) => ({
        label: option.knowledgePointName,
        value: option.id,
        id: option.id,
        groupId: item.id
      }))
    )
  }
}
