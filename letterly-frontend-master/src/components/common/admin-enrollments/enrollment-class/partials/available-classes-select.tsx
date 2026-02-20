import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { FormSelect } from '@/components/common/form/components/form-select'
import { useAvailableClassesSelector } from '../hooks/useAvailableClassesSelector'
import { useStudentId } from '@/hooks/useStudentId'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'

export const AvailableClassesSelect = () => {
  const { studentId } = useStudentId()
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch
  } = useAvailableClassesSelector(studentId)

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.CLASS]}
      name={FORM_FIELD.CLASS}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.CLASS]}
      required
      options={data}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll={true}
      searchQuery={true}
      onSearch={handleSearch}
      className="w-full"
      wrapperClass="space-y-2"
    />
  )
}
