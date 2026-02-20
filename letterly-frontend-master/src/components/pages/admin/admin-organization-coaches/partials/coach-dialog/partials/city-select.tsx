import { FormSelect } from '@/components/common/form/components/form-select'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useCitySelector } from '../hooks/useCitySelector'

export const CitySelect = () => {
  const {
    stateProvince,
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch
  } = useCitySelector()

  if (!stateProvince?.id) {
    return (
      <FormSelect
        label={FORM_LABEL[FORM_FIELD.CITY]}
        name={FORM_FIELD.CITY}
        placeholder={FORM_PLACEHOLDER.CITY_COUNTRY_FIRST}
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
      label={FORM_LABEL[FORM_FIELD.CITY]}
      name={FORM_FIELD.CITY}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.CITY]}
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
