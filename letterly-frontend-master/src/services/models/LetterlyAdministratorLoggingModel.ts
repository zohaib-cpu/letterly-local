import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class LetterlyAdministratorLoggingModel extends ApiModel<
  typeof api.getLetterlyAdministartorLogging
> {
  get rawData() {
    return this.resource.data
  }
}
