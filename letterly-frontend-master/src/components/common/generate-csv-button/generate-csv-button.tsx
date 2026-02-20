import React from 'react'

import { mkConfig, generateCsv, download } from 'export-to-csv'
import { Download } from 'lucide-react'

import { Button } from '@/components/ui/button'

type GenerateCsvButtonProps = {
  data: Record<string, any>[]
  filename: string
}

export const GenerateCsvButton: React.FC<GenerateCsvButtonProps> = ({ data, filename }) => {
  if (data.length === 0) {
    return null
  }

  const csvConfig = mkConfig({
    filename,
    fieldSeparator: ',',
    decimalSeparator: '.',
    useKeysAsHeaders: true
  })

  const handleExport = () => {
    const csv = generateCsv(csvConfig)(data)
    download(csvConfig)(csv)
  }

  return (
    <Button variant="link" className="flex items-center gap-2 text-[16px]" onClick={handleExport}>
      <Download />
      Download CSV
    </Button>
  )
}
