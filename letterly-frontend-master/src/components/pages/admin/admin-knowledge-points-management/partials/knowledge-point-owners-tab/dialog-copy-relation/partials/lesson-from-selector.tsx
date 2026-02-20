import { FormSelect } from '@/components/common/form/components/form-select'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../shared/consts'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useLessonsFromSelector } from '../hooks/useLessonsFromSelector'

export const LessonFromSelector = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch,
    handleLessonChange,
    selectedClass
  } = useLessonsFromSelector()

  if (!selectedClass) {
    return (
      <FormSelect
        label={FORM_LABEL[FORM_FIELD.FROM_LESSON]}
        name={FORM_FIELD.FROM_LESSON}
        placeholder={FORM_PLACEHOLDER.LESSON_FROM_CLASS_FIRST}
        options={[]}
        className="w-full"
        wrapperClass="space-y-2"
      />
    )
  }

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.FROM_LESSON]}
      name={FORM_FIELD.FROM_LESSON}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.FROM_LESSON]}
      options={data}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll={true}
      searchQuery={true}
      onSearch={handleSearch}
      customOnChange={handleLessonChange}
      className="w-full"
      wrapperClass="space-y-2"
    />
  )
}
