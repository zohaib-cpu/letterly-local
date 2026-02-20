import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useCitySelector } from '../hooks/useCitySelector'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../../consts'

export const SelectorCity = ({ editMode }: { editMode: boolean }) => {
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
        disabled={!editMode}
        name={FORM_FIELD.CITY}
        placeholder={FORM_PLACEHOLDER.CITY_STATE_FIRST}
        {...(editMode && { required: true })}
        options={[]}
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
      label={FORM_LABEL[FORM_FIELD.CITY]}
      name={FORM_FIELD.CITY}
      disabled={!editMode}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.CITY]}
      {...(editMode && { required: true })}
      options={data}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll={true}
      searchQuery={true}
      onSearch={handleSearch}
      className="w-full"
      wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
    />
  )
}
