import { api } from 'services/api'
import { CountryDto } from '../LetterlyApi'

import { ApiModel } from './ApiModel'

export class CountriesModel extends ApiModel<typeof api.getCountries> {
  get rawData(): CountryDto[] {
    return this.resource.data.data
  }

  get countriesSelectOptions() {
    if (!this.rawData) return []

    return this.rawData.map((country: CountryDto) => ({
      label: country.countryName,
      value: country.id,
      id: country.id
    }))
  }
}
