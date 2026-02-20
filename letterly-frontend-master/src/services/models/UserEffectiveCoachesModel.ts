import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { CoachDto } from '../LetterlyApi'

export class UserEffectiveCoachesModel extends ApiModel<typeof api.getUserEffectiveCoaches> {
  get rawData() {
    return this.resource.data.data
  }

  get meta() {
    return this.resource.data.meta
  }

  get totalPages() {
    if (!this.meta.pageCount) {
      return 1
    }

    return this.meta.pageCount
  }

  get totalRecords() {
    if (!this.meta.itemCount) {
      return 0
    }

    return this.meta.itemCount
  }

  getUserInitials(index = 0) {
    if (!this.rawData[index]) {
      return ''
    }

    const userData = this.rawData[index] as unknown as CoachDto

    if (!userData.firstName || !userData.lastName) {
      return ''
    }

    const firstName = userData.firstName.slice(0, 1)
    const lastName = userData.lastName.slice(0, 1)

    return `${firstName}${lastName}`.toUpperCase()
  }
}
