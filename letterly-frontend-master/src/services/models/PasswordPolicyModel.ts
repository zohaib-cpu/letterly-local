import { api } from 'services/api'
import { USER_TYPE } from '../../data/user-type'
import { PasswordPolicyDto } from '../LetterlyApi'

import { ApiModel } from './ApiModel'

export class PasswordPolicyModel extends ApiModel<typeof api.getPasswordPolicy> {
  get rawData(): PasswordPolicyDto[] {
    // @ts-expect-error API inconsistencies
    return this.resource.data
  }

  userTypePasswordPolicy(userType: USER_TYPE) {
    return this.rawData.filter((user) => user.userType.userType === userType)[0]
  }
}
