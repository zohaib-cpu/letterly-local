import { api } from 'services/api'
import { StateProvinceDto } from '../LetterlyApi'

import { ApiModel } from './ApiModel'

export class StateModel extends ApiModel<typeof api.getState> {
  get rawData(): StateProvinceDto[] {
    return this.resource.data.data
  }

  get stateSelectOptions() {
    if (!this.rawData) return []

    return this.rawData.map((state: StateProvinceDto) => ({
      label: state.stateName,
      value: state.id,
      id: state.id
    }))
  }
}
