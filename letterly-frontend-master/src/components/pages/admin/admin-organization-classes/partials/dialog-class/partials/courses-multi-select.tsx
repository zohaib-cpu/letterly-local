import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { FormMultiSelect } from '@/components/common/form/components/form-multi-select'
import { useCourseSelectorOptions } from '@/hooks/infiniteQueryOptions/useCourseSelectorOptions'

export const CoursesMultiSelect = () => {
  const {
    data: allCourses,
    isError,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    handleSearch,
    isInitialLoad,
    isFetching
  } = useCourseSelectorOptions()

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormMultiSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.CLASS_COURSES]}
      name={FORM_FIELD.CLASS_COURSES}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.CLASS_COURSES]}
      options={allCourses}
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
