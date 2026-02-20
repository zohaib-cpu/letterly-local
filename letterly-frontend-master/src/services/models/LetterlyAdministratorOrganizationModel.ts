import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class LetterlyAdministratorOrganizationModel extends ApiModel<
  typeof api.getLetterlyAdministratorOrganization
> {
  get rawData() {
    return this.resource.data
  }

  get colors() {
    return this.rawData.colors
  }

  get organizationId() {
    return this.rawData.id
  }

  get logo() {
    return this.rawData.logo
  }

  get banner() {
    return this.rawData.banner
  }

  get favicon() {
    return this.rawData.favicon
  }

  get css() {
    return this.rawData.css
  }
}
