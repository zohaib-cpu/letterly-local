import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { FormMultiSelect } from '@/components/common/form/components/form-multi-select'
import { useLessonsSelectorOptions } from '../hooks/useLessonsSelectorOptions'

export const LessonsMultiSelector = () => {
  const {
    data: allLessons,
    isError,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    handleSearch,
    isInitialLoad,
    isFetching
  } = useLessonsSelectorOptions()

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormMultiSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.LESSONS]}
      name={FORM_FIELD.LESSONS}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.LESSONS]}
      options={allLessons}
      className="w-full"
      onSearch={handleSearch}
      onLoadMore={fetchNextPage}
      isLoading={!isInitialLoad && isFetching}
      hasMore={hasNextPage}
      infiniteScroll={true}
      searchQuery={true}
    />
  )
}
