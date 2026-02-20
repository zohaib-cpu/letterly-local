import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class AdminDashboardModel extends ApiModel<typeof api.getAdminDashboard> {
  get rawData() {
    return this.resource.data
  }

  get counts() {
    return this.rawData.counts
  }
}
