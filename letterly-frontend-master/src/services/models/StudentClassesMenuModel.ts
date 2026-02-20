import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class StudentClassesMenuModel extends ApiModel<typeof api.getStudentClassesMenu> {
  get rawData() {
    return this.resource.data
  }
}
