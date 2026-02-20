import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class StudentInsightsMatrixModel extends ApiModel<typeof api.getStudentInsightsMatrix> {
  get rawData() {
    return this.resource.data
  }

  get classificationGroups() {
    return this.rawData.classificationGroups
  }

  get divisions() {
    return this.rawData.divisions
  }
}
