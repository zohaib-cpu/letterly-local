import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class AdminStudentSiblingsModel extends ApiModel<typeof api.getAdminStudentSiblings> {
  get rawData() {
    return this.resource.data
  }
}
