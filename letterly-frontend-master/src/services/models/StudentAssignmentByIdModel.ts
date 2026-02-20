import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class StudentAssignmentByIdModel extends ApiModel<typeof api.getStudentAssignmentById> {
  get rawData() {
    return this.resource.data
  }
}
