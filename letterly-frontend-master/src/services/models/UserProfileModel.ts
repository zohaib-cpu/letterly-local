import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'

export class UserProfileModel extends ApiModel<typeof api.getUserProfile> {
  get rawData() {
    return this.resource.data
  }

  get allowedFileExtensions() {
    // @ts-expect-error -- types?
    return this.rawData.allowedFileExtensions
  }

  get billingCityOption() {
    return createSelectOptionSafe(this.rawData.billingCity, 'cityName')
  }

  get cityOption() {
    return createSelectOptionSafe(this.rawData.city, 'cityName')
  }

  get billingCountryOption() {
    return createSelectOptionSafe(this.rawData.billingCountry, 'countryName')
  }

  get countryOption() {
    return createSelectOptionSafe(this.rawData.country, 'countryName')
  }

  get billingStateProvinceOption() {
    return createSelectOptionSafe(this.rawData.billingStateProvince, 'stateName')
  }

  get stateProvinceOption() {
    return createSelectOptionSafe(this.rawData.stateProvince, 'stateName')
  }

  get billingPostalCodeOption() {
    return createSelectOptionSafe(this.rawData.billingPostalCode, 'postalCode')
  }

  get postalCodeOption() {
    return createSelectOptionSafe(this.rawData.postalCode, 'postalCode')
  }

  get userInitials() {
    if (!this.rawData.firstName || !this.rawData.lastName) {
      return ''
    }

    const firstName = this.rawData.firstName.slice(0, 1)
    const lastName = this.rawData.lastName.slice(0, 1)

    return `${firstName}${lastName}`.toUpperCase()
  }

  get isStudentBelowThirteen() {
    // @ts-expect-error Missing userType api type
    if (this.rawData.userType?.userType === 'STUDENT') {
      if (this.rawData.age && this.rawData.age < 13) {
        return true
      } else {
        return false
      }
    }
    return true
  }

  get isPasswordExpired() {
    return this.rawData.isPasswordExpired
  }

  get viralLoopsAuth() {
    return {
      email: this.rawData.viralLoopsReferrer,
      firstname: this.rawData.firstName,
      lastname: this.rawData.lastName
    }
  }
}
