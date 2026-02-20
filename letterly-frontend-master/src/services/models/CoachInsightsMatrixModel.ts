import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class CoachInsightsMatrixModel extends ApiModel<typeof api.getCoachInsightsMatrix> {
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
