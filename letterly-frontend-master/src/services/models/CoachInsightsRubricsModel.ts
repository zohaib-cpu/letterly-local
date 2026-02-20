import { api } from 'services/api'
import { ApiModel } from './ApiModel'

export class CoachInsightsRubricsModel extends ApiModel<typeof api.getCoachInsightsRubrics> {
  get rawData() {
    return this.resource.data
  }
}
