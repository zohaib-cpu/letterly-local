import { api } from 'services/api'
import { Option } from '@/components/common/form/components/form-select'

import { ApiModel } from './ApiModel'
import { OrganizationDto } from '../LetterlyApi'

export class LetterlyAdministratorOrganizationsModel extends ApiModel<
  typeof api.getLetterlyAdministratorOrganizations
> {
  get rawData() {
    return this.resource.data
  }

  // usage in clone selector e.g
  get organizationOptionsIds(): Option[] {
    if (!this.rawData.data) return []

    return this.rawData.data.map((el: OrganizationDto) => ({
      id: el.id,
      value: el.id,
      label: el.organizationName
    }))
  }

  // usage in sidebar select e.g
  get organizationOptions(): Option<string>[] {
    if (!this.rawData.data) return []

    // @ts-expect-error Missing api types
    return this.rawData.data.map((el: OrganizationDto) => ({
      id: el.id,
      value: el.organizationShortName,
      label: el.organizationName
    }))
  }

  get meta() {
    return this.rawData.meta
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
