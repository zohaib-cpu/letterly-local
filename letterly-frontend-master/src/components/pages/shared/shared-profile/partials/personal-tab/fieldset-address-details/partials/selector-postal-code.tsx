import { FormSelect } from '../../../../../../../common/form/components/form-select'
import React from 'react'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { usePostalCodeSelector } from '../hooks/usePostalCodeSelector'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../../consts'

export const SelectorPostalCode: React.FC<{ editMode: boolean }> = ({ editMode }) => {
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
        placeholder={FORM_PLACEHOLDER.CITY_STATE_FIRST}
        {...(editMode && { required: true })}
        options={[]}
        disabled={!editMode}
        className="w-full"
        wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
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
      label={FORM_LABEL[FORM_FIELD.POSTAL_CODE]}
      name={FORM_FIELD.POSTAL_CODE}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.POSTAL_CODE]}
      {...(editMode && { required: true })}
      options={data}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll={true}
      searchQuery={true}
      onSearch={handleSearch}
      disabled={!editMode}
      className="w-full"
      wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
    />
  )
}
