import { api } from 'services/api'
import { ApiModel } from './ApiModel'

export class StudentInsightsRubricsModel extends ApiModel<typeof api.getStudentInsightsRubrics> {
  get rawData() {
    return this.resource.data
  }
}
