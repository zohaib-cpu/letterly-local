import { FormSelect } from '@/components/common/form/components/form-select'
import React from 'react'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { usePostalCodeSelector } from '../hooks/usePostalCodeSelector'

export const PostalCodeSelect: React.FC = () => {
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
  } = usePostalCodeSelector()

  if (!stateProvince?.id) {
    return (
      <FormSelect
        label={FORM_LABEL[FORM_FIELD.POSTAL_CODE]}
        name={FORM_FIELD.POSTAL_CODE}
        placeholder={FORM_PLACEHOLDER.POSTAL_CODE_STATE_FIRST}
        required
        options={[]}
        className="w-full"
      />
    )
  }

  if (isError) {
    return <ViewError error={error} />
  }

  if (isInitialLoad && isLoading) {
    return <ViewLoadingSelect />
  }

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.POSTAL_CODE]}
      name={FORM_FIELD.POSTAL_CODE}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.POSTAL_CODE]}
      required
      options={data}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll={true}
      searchQuery={true}
      onSearch={handleSearch}
      className="w-full"
    />
  )
}
