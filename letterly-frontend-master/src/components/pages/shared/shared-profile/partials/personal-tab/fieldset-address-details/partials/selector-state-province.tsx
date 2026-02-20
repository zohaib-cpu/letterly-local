import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useStateProvinceSelector } from '../hooks/useStateProvinceSelector'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../../consts'

export const SelectorStateProvince = ({ editMode }: { editMode: boolean }) => {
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
        {...(editMode && { required: true })}
        options={[]}
        disabled={!editMode}
        className="w-full"
        wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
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
      {...(editMode && { required: true })}
      options={stateData}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      disabled={!editMode}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll={true}
      searchQuery={true}
      onSearch={handleSearch}
      customOnChange={handleStateProvinceChange}
      className="w-full"
      wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
    />
  )
}
