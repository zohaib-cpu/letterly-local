import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class StudentInsightsStatisticsModel extends ApiModel<
  typeof api.getStudentInsightsStatistics
> {
  get rawData() {
    return this.resource.data
  }
}
