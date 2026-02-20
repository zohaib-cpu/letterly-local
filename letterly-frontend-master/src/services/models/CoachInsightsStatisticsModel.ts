import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class CoachInsightsStatisticsModel extends ApiModel<typeof api.getCoachInsightsStatistics> {
  get rawData() {
    return this.resource.data
  }
}
