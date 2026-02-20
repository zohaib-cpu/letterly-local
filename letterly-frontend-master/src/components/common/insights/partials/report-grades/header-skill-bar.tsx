export const HeaderSkillBar: React.FC<{
  name: string
  value: string | number
  average: string | number
}> = ({ name, value, average }) => {
  const numericValue = typeof value === 'string' ? (value === 'NA' ? 0 : parseFloat(value)) : value
  const numericAverage =
    typeof average === 'string' ? (average === 'NA' ? 0 : parseFloat(average)) : average

  const getAverageLabelPosition = (avg: number): string => {
    const position = Math.max(Math.min(avg, 95), 5)
    return `${position}%`
  }

  return (
    <div className="mb-2 mt-2">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-semibold text-gray-800">{name}</span>
        <span className="text-sm font-bold">{value}</span>
      </div>
      {numericValue > 0 && (
        <div className="relative">
          <div className="h-4 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className={`h-full rounded-full ${numericValue > 60 ? 'bg-others-blue' : 'bg-others-purple'} transition-all duration-300`}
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
                className="absolute -bottom-5 text-xs text-gray-500 transform -translate-x-1/2"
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
