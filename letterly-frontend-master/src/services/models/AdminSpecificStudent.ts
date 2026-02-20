import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'

export class AdminSpecificStudent extends ApiModel<typeof api.getAdminSpecificStudent> {
  get rawData() {
    return this.resource.data
  }

  get studentInitials() {
    if (!this.rawData.firstName || !this.rawData.lastName) {
      return ''
    }

    const firstName = this.rawData.firstName.slice(0, 1)
    const lastName = this.rawData.lastName.slice(0, 1)

    return `${firstName}${lastName}`.toUpperCase()
  }

  get isEmailPendingVerification() {
    if (!this.rawData.emailPendingVerification) {
      return null
    }

    return this.rawData.emailPendingVerification
  }

  get isPhonePendingVerification() {
    if (!this.rawData.phonePendingVerification) {
      return null
    }

    return this.rawData.phonePendingVerification
  }

  get studentBillingCityOption() {
    return createSelectOptionSafe(this.rawData.billingCity, 'cityName')
  }

  get studentCityOption() {
    return createSelectOptionSafe(this.rawData.city, 'cityName')
  }

  get studentBillingCountryOption() {
    return createSelectOptionSafe(this.rawData.billingCountry, 'countryName')
  }

  get studentCountryOption() {
    return createSelectOptionSafe(this.rawData.country, 'countryName')
  }

  get studentBillingStateProvinceOption() {
    return createSelectOptionSafe(this.rawData.billingStateProvince, 'stateName')
  }

  get studentStateProvinceOption() {
    return createSelectOptionSafe(this.rawData.stateProvince, 'stateName')
  }

  get studentBillingPostalCodeOption() {
    return createSelectOptionSafe(this.rawData.billingPostalCode, 'postalCode')
  }

  get studentPostalCodeOption() {
    return createSelectOptionSafe(this.rawData.postalCode, 'postalCode')
  }
}
