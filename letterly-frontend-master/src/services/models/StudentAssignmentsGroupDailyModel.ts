import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class StudentAssignmentsGroupDailyModel extends ApiModel<
  typeof api.getStudentAssignmentsGroupDaily
> {
  get rawData() {
    return this.resource.data
  }
}
