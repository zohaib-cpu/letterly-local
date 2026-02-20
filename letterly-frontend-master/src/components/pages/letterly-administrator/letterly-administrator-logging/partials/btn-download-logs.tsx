import React from 'react'
import { FiltersContextValue } from '@/context/filters/types'
import { useLetterlyAdministratorLogging } from '@/services/query/useLetterlyAdministratorLogging'
import { Button } from '@/components/ui/button'
import { AuthEvent } from '@/services/LetterlyApi'
import { format } from 'date-fns'

export const BtnDownloadLogs: React.FC<FiltersContextValue> = (props) => {
  const { filterValues } = props

  const { data, isError, isPending } = useLetterlyAdministratorLogging([
    {
      ...filterValues
    }
  ])

  const handleDownload = () => {
    const csvData = convertToCSV(data?.rawData)

    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' })

    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = `letterly_logs_${new Date(Date.now())}.csv`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)
  }

  const convertToCSV = (data?: AuthEvent[]) => {
    if (data?.length === 0) return ''

    const headers = [
      'id',
      'event',
      'organization',
      'user',
      'uid',
      'code',
      'step',
      'status',
      'message',
      'createdAt'
    ]

    const rows = data?.map((item) => [
      item.id || '',
      item.event || '',
      item.organization || '',
      item.user || '',
      // @ts-expect-error Missing api types
      item.data.uid || '',
      // @ts-expect-error Missing api types
      item.data?.code || '',
      // @ts-expect-error Missing api types
      item.data?.step || '',
      // @ts-expect-error Missing api types
      item.data?.status || '',
      // @ts-expect-error Missing api types
      item.data?.message || '',
      format(item.createdAt, 'MMMM d, yyyy h:mm a') || ''
    ])

    const csvContent = [
      headers.join(','),
      ...(rows
        ? rows.map((row) => row.map((field) => `"${String(field).replace(/"/g, '""')}"`).join(','))
        : [])
    ].join('\n')

    return csvContent
  }

  return (
    <Button
      isLoading={isPending}
      onClick={handleDownload}
      disabled={isPending || isError || data?.rawData.length === 0}
    >
      Download logs
    </Button>
  )
}
