import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { TimeZoneDto } from '@/services/LetterlyApi'

export class TimezonesModel extends ApiModel<typeof api.getTimezones> {
  get rawData(): TimeZoneDto[] {
    return this.resource.data.data
  }

  get selectOptions() {
    return this.rawData.map((el) => {
      return {
        label: `${el.code} - ${el.timeZoneName}`,
        id: el.id,
        value: el.id
      }
    })
  }

  get meta() {
    // @ts-expect-error Missing meta
    return this.resource.meta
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
}
