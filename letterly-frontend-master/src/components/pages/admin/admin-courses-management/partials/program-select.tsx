import React from 'react'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useCoursesContext } from './courses-context'
import { useUrlState } from '@/hooks/useUrlState'
import { URL_PARAMS } from '@/data/url-params'
import { Select, Option } from '@/components/common/form/components/form-select'
import { useProgramSelectorOptions } from './courses-dialog/hooks/useProgramSelectOptions'

export const ProgramSelect: React.FC = () => {
  const { updateSelectedProgram } = useCoursesContext()

  const [selectedProgramId, setSelectedProgramId] = useUrlState({
    param: URL_PARAMS.PROGRAM_ID,
    onChange: (newProgramId) => {
      if (newProgramId && !isNaN(Number(newProgramId))) {
        updateSelectedProgram?.([Number(newProgramId)])
      } else {
        updateSelectedProgram?.([])
      }
    }
  })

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

  const handleProgramChange = (option: Option) => {
    setSelectedProgramId(option && Object.keys(option).length > 0 ? String(option.id) : null)
  }

  const handleClear = () => {
    setSelectedProgramId(null)
  }

  if (isError) {
    return <ViewError error={error} />
  }

  if (isInitialLoad && isLoading) {
    return <ViewLoadingSelect className="w-[180px] h-10" />
  }

  const selectedOption =
    selectedProgramId && data?.length
      ? data.find((program) => String(program.id) === selectedProgramId)
      : undefined

  const selectedValue = selectedOption
    ? {
        id: selectedOption.id,
        value: selectedOption.id,
        label: selectedOption.label
      }
    : undefined

  return (
    <Select
      placeholder="Select program..."
      searchPlaceholder="Search..."
      options={data}
      value={selectedValue}
      onChange={handleProgramChange}
      onClear={handleClear}
      onSearch={handleSearch}
      isLoading={isLoading || isFetching}
      hasMore={!!hasNextPage}
      onLoadMore={fetchNextPage}
      infiniteScroll={true}
      searchQuery={true}
    />
  )
}
