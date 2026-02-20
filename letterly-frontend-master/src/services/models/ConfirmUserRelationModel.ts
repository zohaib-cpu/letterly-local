import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class ConfirmUserRelationModel extends ApiModel<typeof api.getConfirmUserRelation> {
  get rawData() {
    return this.resource.data
  }
}
