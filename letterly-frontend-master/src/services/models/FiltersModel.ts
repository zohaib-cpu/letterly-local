import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { EnumDto, FiltersDto } from '../LetterlyApi'
import { BookmarkType } from '../../data/bookmark-type'

export class FiltersModel extends ApiModel<typeof api.getFilters> {
  get rawData(): FiltersDto {
    return this.resource.data
  }

  get assignments() {
    return this.rawData.assignments
  }

  get globalSearch() {
    return this.rawData.globalSearch
  }

  get eventRecordTypes() {
    return this.rawData.eventRecordTypes
  }

  get classes() {
    return this.rawData.classes
  }

  get classesTypeSelectOptions() {
    return (
      // @ts-expect-error - types?
      this.classes.type?.map((item: EnumDto) => ({
        label: item.display || item.name,
        value: item.id,
        id: item.id
      })) || []
    )
  }

  get publicationTypeSelectOptions() {
    return (
      this.rawData.publicationType.map((item) => ({
        label: item.display || item.name,
        value: item.id,
        id: item.id
      })) || []
    )
  }

  get assignmentTypeSelectOptions() {
    return (
      // @ts-expect-error - types?
      this.rawData.assignments.assignmentType?.map((item) => ({
        label: item.display || item.name,
        value: item.id,
        id: item.id
      })) || []
    )
  }

  get assignmentProgress() {
    return (
      // @ts-expect-error - types?
      this.rawData.assignments.assignmentProgress?.map((item) => ({
        label: item.display || item.name,
        value: item.id,
        id: item.id
      })) || []
    )
  }

  get assignmentStatus() {
    return (
      // @ts-expect-error - types?
      this.rawData.assignments.assignmentStatus?.map((item) => ({
        label: item.display || item.name,
        value: item.id,
        id: item.id
      })) || []
    )
  }

  get assignmentClassificationSelectOption() {
    return (
      // @ts-expect-error - types?
      this.rawData.assignments.assignmentClassification?.map((item) => ({
        label: item.display || item.name,
        value: item.id,
        id: item.id
      })) || []
    )
  }

  get readingDifficutyLevelSelectOption() {
    return (
      // @ts-expect-error - types?
      this.rawData.assignments.readingDifficultyLevel?.map((item) => ({
        label: item.display || item.name,
        value: item.id,
        id: item.id
      })) || []
    )
  }

  getBookmarksType(param: BookmarkType): EnumDto {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    return this.resource.data.bookmarks.type.find((filter: EnumDto) => filter.code === param)
  }

  get lessons() {
    return this.rawData.lessons
  }

  get userLinkTypes() {
    return this.rawData.userLinkTypes.map((el) => ({
      label:
        el.relationshipType.description.charAt(0).toUpperCase() +
        el.relationshipType.description.slice(1).toLowerCase(),
      value: Number(el.relationshipType.id),
      id: Number(el.relationshipType.id)
    }))
  }

  get userLinkTypesParentsGuardianStudentSelectOptions() {
    return this.rawData.userLinkTypesParentsGuardianStudent.map((el) => ({
      label: el.name,
      value: Number(el.id),
      id: Number(el.id)
    }))
  }
}
