import { api } from 'services/api'
import { PostalCodeDto } from '../LetterlyApi'

import { ApiModel } from './ApiModel'

export class PostalCodesModel extends ApiModel<typeof api.getPostalCodes> {
  get rawData(): PostalCodeDto[] {
    return this.resource.data.data
  }

  get postalCodeSelectOptions() {
    if (!this.rawData) return []

    return this.rawData.map((pc: PostalCodeDto) => ({
      label: pc.postalCode,
      value: pc.id,
      id: pc.id
    }))
  }
}
