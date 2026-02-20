import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class StudentGlobalAssignmentsGroupDailyModel extends ApiModel<
  typeof api.getGlobalStudentAssignmentsGroupDaily
> {
  get rawData() {
    return this.resource.data
  }
}
