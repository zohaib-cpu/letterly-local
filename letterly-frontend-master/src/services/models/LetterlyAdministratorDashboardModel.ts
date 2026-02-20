import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class LetterlyAdministratorDashboardModel extends ApiModel<
  typeof api.getLetterlyAdministratorDashboard
> {
  get rawData() {
    return this.resource.data
  }

  get counts() {
    return this.rawData.counts
  }
}
