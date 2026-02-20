import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class AdminAssignmentByIdModel extends ApiModel<typeof api.getAdminAssignmentById> {
  get rawData() {
    return this.resource.data
  }
}
