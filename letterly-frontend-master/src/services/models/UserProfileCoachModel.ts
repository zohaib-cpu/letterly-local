import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class UserProfileCoachModel extends ApiModel<typeof api.getUserProfileCoach> {
  get rawData() {
    return this.resource.data
  }

  get userInitials() {
    if (!this.rawData.firstName || !this.rawData.lastName) {
      return ''
    }

    const firstName = this.rawData.firstName.slice(0, 1)
    const lastName = this.rawData.lastName.slice(0, 1)

    return `${firstName}${lastName}`.toUpperCase()
  }
}
