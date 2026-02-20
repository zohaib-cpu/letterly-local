import React from 'react'

interface SkillBarProps {
  name: string
  value: string | number
  average: string | number
}

const SkillBar: React.FC<SkillBarProps> = (props) => {
  const { name, value, average } = props

  const numericValue = typeof value === 'string' ? (value === 'NA' ? 0 : parseFloat(value)) : value
  const numericAverage =
    typeof average === 'string' ? (average === 'NA' ? 0 : parseFloat(average)) : average

  const getAverageLabelPosition = (avg: number): string => {
    const position = Math.max(Math.min(avg, 95), 5)
    return `${position}%`
  }

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-700">{name}</span>
        <span className="text-sm font-semibold">{value}</span>
      </div>
      {numericValue > 0 && (
        <div className="relative min-h-8">
          <div className="h-4 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className={`h-full rounded-full ${numericValue > 60 ? 'bg-others-blue' : 'bg-others-purple '} transition-all duration-300`}
              style={{ width: `${numericValue}%` }}
            />
          </div>
          {numericAverage > 0 && (
            <>
              <div
                className="absolute top-0 w-0.5 h-4 bg-gray-900"
                style={{ left: `${numericAverage}%` }}
              />
              <div
                className="absolute bottom-0 text-xs text-gray-500 transform -translate-x-1/2"
                style={{ left: getAverageLabelPosition(numericAverage) }}
              >
                {average}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default SkillBar
