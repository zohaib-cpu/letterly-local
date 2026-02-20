import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class OrganizationConfigurationModel extends ApiModel<
  typeof api.getOrganizationConfiguration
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
