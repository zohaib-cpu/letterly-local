import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { EnumDto, FiltersDto } from '../LetterlyApi'
import { BookmarkType } from '../../data/bookmark-type'

export class FiltersCoachModel extends ApiModel<typeof api.getCoachFilters> {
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

  get assignmentStatusSelectOption() {
    return (
      // @ts-expect-error - types?
      this.rawData.assignments.assignmentStatus?.map((item) => ({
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
}
