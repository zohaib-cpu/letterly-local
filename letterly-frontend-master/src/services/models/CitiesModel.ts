import { api } from 'services/api'
import { CityDto } from '../LetterlyApi'

import { ApiModel } from './ApiModel'

export class CitiesModel extends ApiModel<typeof api.getCities> {
  get rawData(): CityDto[] {
    return this.resource.data.data
  }

  get citySelectOptions() {
    if (!this.rawData) return []

    return this.rawData.map((city: CityDto) => ({
      label: city.cityName,
      value: city.id,
      id: city.id
    }))
  }
}
