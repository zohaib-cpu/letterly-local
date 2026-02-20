import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class CoachClassTopicsModel extends ApiModel<typeof api.getCoachClassTopics> {
  get rawData() {
    return this.resource.data.data
  }
}
