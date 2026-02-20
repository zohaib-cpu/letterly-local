import { FormSelect } from '@/components/common/form/components/form-select'
import React from 'react'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useCourseSelectorOptions } from '../../../../../../../hooks/infiniteQueryOptions/useCourseSelectorOptions'

export const CourseSelect: React.FC = () => {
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
  } = useCourseSelectorOptions()

  if (isError) {
    return <ViewError error={error} />
  }

  if (isInitialLoad && isLoading) {
    return <ViewLoadingSelect label />
  }

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.COURSE]}
      name={FORM_FIELD.COURSE}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.COURSE]}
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
