import { api } from 'services/api'
import { Option } from '../../components/common/form/components/form-select'

import { ApiModel } from './ApiModel'

// Missing types in API
interface ApiResponse {
  data: StudentRelation[]
  meta: PaginationMeta
}

export interface StudentRelation {
  id: string
  studentId: string
  firstName: string
  lastName: string
  email: string
  relation: string
}

interface PaginationMeta {
  page: number
  take: number
  itemCount: number
  pageCount: number
  hasPreviousPage: boolean
  hasNextPage: boolean
}

export class ParentStudentModel extends ApiModel<typeof api.getParentChildren> {
  get rawData() {
    return this.resource.data as unknown as ApiResponse
  }

  get organizationOptions(): Option[] {
    return this.rawData.data.map((el) => ({
      id: Number(el.studentId),
      value: Number(el.studentId),
      label: `${el.firstName} ${el.lastName}`
    }))
  }

  get invitationCounts(): number {
    // @ts-expect-error Missing api types
    return this.rawData.data.filter((el) => el.linkStatus.status === 'INVITED').length
  }

  get isSomeStudentActive(): boolean {
    // @ts-expect-error Missing api types
    return this.rawData.data.find((el) => el.linkStatus.status === 'ACTIVE')
  }

  get isEmpty() {
    return this.rawData.data.length === 0
  }
}
