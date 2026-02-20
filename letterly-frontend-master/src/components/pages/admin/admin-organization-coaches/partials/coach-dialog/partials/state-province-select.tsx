import { FormSelect } from '@/components/common/form/components/form-select'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useStateProvinceSelector } from '../hooks/useStateProvinceSelector'

export const StateProvinceSelect = () => {
  const {
    currentCountry,
    stateData,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch,
    handleStateProvinceChange
  } = useStateProvinceSelector()

  if (!currentCountry?.id) {
    return (
      <FormSelect
        label={FORM_LABEL[FORM_FIELD.STATE_PROVINCE]}
        name={FORM_FIELD.STATE_PROVINCE}
        placeholder={FORM_PLACEHOLDER.STATE_COUNTRY_FIRST}
        required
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
      label={FORM_LABEL[FORM_FIELD.STATE_PROVINCE]}
      name={FORM_FIELD.STATE_PROVINCE}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.STATE_PROVINCE]}
      required
      options={stateData}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll={true}
      searchQuery={true}
      onSearch={handleSearch}
      customOnChange={handleStateProvinceChange}
      className="w-full"
      wrapperClass="space-y-2"
    />
  )
}
