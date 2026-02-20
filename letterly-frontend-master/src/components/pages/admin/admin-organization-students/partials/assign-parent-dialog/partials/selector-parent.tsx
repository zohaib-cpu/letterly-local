import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useAdminParentSelectorOptions } from '@/hooks/infiniteQueryOptions/useAdminParentSelectorOptions'

export const SelectorParent = () => {
  const {
    data: parents,
    isError,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    handleSearch,
    isInitialLoad,
    isFetching
  } = useAdminParentSelectorOptions()

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.PARENT]}
      name={FORM_FIELD.PARENT}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.PARENT]}
      required
      options={parents}
      className="w-full"
      wrapperClass="space-y-2"
      onSearch={handleSearch}
      onLoadMore={fetchNextPage}
      isLoading={!isInitialLoad && isFetching}
      hasMore={hasNextPage}
      infiniteScroll
      searchQuery
    />
  )
}
