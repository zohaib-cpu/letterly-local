import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class UserGuardiansModel extends ApiModel<typeof api.getUserGuardians> {
  get rawData() {
    return this.resource.data
  }

  get isEmpty() {
    return this.rawData.length === 0
  }
}
