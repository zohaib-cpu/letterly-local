import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class ClassModel extends ApiModel<typeof api.getClass> {
  get rawData() {
    return this.resource.data
  }
}
