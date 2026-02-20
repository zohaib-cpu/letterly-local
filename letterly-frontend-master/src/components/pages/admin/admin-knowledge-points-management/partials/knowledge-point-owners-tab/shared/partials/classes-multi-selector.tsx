import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useClassesSelectorOptions } from '../hooks/useClassesSelectorOptions'
import { FormMultiSelect } from '@/components/common/form/components/form-multi-select'

export const ClassesMultiSelector = () => {
  const {
    data: allClasses,
    isError,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    handleSearch,
    isInitialLoad,
    isFetching
  } = useClassesSelectorOptions()

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormMultiSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.CLASSES]}
      name={FORM_FIELD.CLASSES}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.CLASSES]}
      options={allClasses}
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
