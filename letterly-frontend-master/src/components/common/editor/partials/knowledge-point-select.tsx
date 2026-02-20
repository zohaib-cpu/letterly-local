import React, { useMemo } from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { KnowledgePointDto } from '@/services/LetterlyApi'

interface KnowledgePointSelectProps {
  value?: string
  onValueChange: (value: string) => void
  knowledgePoints: KnowledgePointDto[]
  placeholder?: string
  className?: string
}

export const KnowledgePointSelect: React.FC<KnowledgePointSelectProps> = ({
  value,
  onValueChange,
  knowledgePoints,
  placeholder = 'Select knowledge point',
  className
}) => {
  const groupedKnowledgePoints = useMemo(() => {
    return knowledgePoints.reduce<Record<string, KnowledgePointDto[]>>((acc, point) => {
      const classificationName = point.knowledgePointClassification.knowledgePointClassificationName
      if (!acc[classificationName]) {
        acc[classificationName] = []
      }
      acc[classificationName].push(point)
      return acc
    }, {})
  }, [knowledgePoints])

  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className={className}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(groupedKnowledgePoints)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([classification, points]) => (
            <SelectGroup key={classification}>
              <SelectLabel className="font-semibold px-2 py-1.5">{classification}</SelectLabel>
              {points
                .sort((a, b) => a.knowledgePointName.localeCompare(b.knowledgePointName))
                .map((point) => (
                  <SelectItem key={point.id} value={point.id.toString()}>
                    {point.knowledgePointName}
                  </SelectItem>
                ))}
            </SelectGroup>
          ))}
      </SelectContent>
    </Select>
  )
}
