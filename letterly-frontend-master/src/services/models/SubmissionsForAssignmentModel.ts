import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class SubmissionsForAssignmentModel extends ApiModel<
  typeof api.getSubmissionsForAssignment
> {
  get rawData() {
    return this.resource.data
  }

  get initialActiveTab() {
    return this.rawData.length > 0 ? String(this.rawData[0].id) : undefined
  }
}
