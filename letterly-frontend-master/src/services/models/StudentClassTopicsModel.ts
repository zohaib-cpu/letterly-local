import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class StudentClassTopicsModel extends ApiModel<typeof api.getStudentClassTopics> {
  get rawData() {
    return this.resource.data.data
  }
}
