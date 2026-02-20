import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class ParentStudentModel extends ApiModel<typeof api.getParentStudent> {
  get rawData() {
    return this.resource.data
  }
}
