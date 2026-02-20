import { FormSelect } from '@/components/common/form/components/form-select'
import React from 'react'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useProgramSelectorOptions } from '../hooks/useProgramSelectOptions'

export const ProgramSelect: React.FC = () => {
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
  } = useProgramSelectorOptions()

  if (isError) {
    return <ViewError error={error} />
  }

  if (isInitialLoad && isLoading) {
    return <ViewLoadingSelect label />
  }

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.PROGRAM]}
      name={FORM_FIELD.PROGRAM}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.PROGRAM]}
      options={data}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll={true}
      searchQuery={true}
      onSearch={handleSearch}
      required
      className="w-full"
    />
  )
}
