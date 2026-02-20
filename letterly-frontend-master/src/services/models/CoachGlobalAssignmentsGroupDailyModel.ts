import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class CoachGlobalAssignmentsGroupDailyModel extends ApiModel<
  typeof api.getGlobalCoachAssignmentsGroupDaily
> {
  get rawData() {
    return this.resource.data
  }
}
