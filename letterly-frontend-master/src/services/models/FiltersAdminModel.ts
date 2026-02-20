import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { FiltersDto } from '../LetterlyApi'

export class FiltersAdminModel extends ApiModel<typeof api.getAdminFilters> {
  get rawData(): FiltersDto {
    return this.resource.data
  }

  get assignmentStatus() {
    // @ts-expect-error - api types & temporary mapper
    return this.rawData.assignmentStatus.map((el) => {
      return {
        id: el.id,
        value: el.id,
        label: el.display
      }
    })
  }

  get coaches() {
    // @ts-expect-error - types?
    return this.rawData.coaches
  }

  get classes() {
    return this.rawData.classes
  }

  get classesWithProgramCourse() {
    // @ts-expect-error - new field from backend API
    return this.rawData.classesWithProgramCourse || []
  }

  get students() {
    // @ts-expect-error - types?
    return this.rawData.students
  }

  get submissionUsageType() {
    // @ts-expect-error - types?
    return this.rawData.submissionUsageType.map((el) => {
      return {
        id: el.id,
        value: el.id,
        label: el.display
      }
    })
  }

  get userTypes() {
    // @ts-expect-error Missing api type
    return this.rawData.userTypes
      .filter((el: any) => !['TEACHER', 'MASTER_COACH', 'GUARDIAN'].includes(el.code))
      .map((el: any) => {
        return {
          id: el.id,
          value: el.id,
          label: el.display
        }
      })
  }

  get userRoleTypes() {
    // @ts-expect-error Missing api type
    return this.rawData.userRoleTypes
      .filter((el: any) => !['TEACHER', 'MASTER_COACH', 'GUARDIAN'].includes(el.code))
      .map((el: any) => {
        return {
          id: el.id,
          value: el.id,
          label: el.display
        }
      })
  }

  get coursesClassSelector() {
    return this.rawData.coursesClassSelector.map((el) => {
      return {
        id: el.id,
        value: el.id,
        label: el.name
      }
    })
  }

  get userLinkStatus() {
    return this.rawData.userLinkStatus
  }
}
