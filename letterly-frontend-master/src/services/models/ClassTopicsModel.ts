import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { ClassTopicDto } from '../LetterlyApi'

export class ClassTopicsModel extends ApiModel<typeof api.getClassTopics> {
  get rawData() {
    return this.resource.data.data
  }

  get classTopicsSelectOptions() {
    if (!this.rawData) return []

    return this.rawData.map((item: ClassTopicDto) => ({
      label: item.title,
      value: item.id,
      id: item.id
    }))
  }
}
