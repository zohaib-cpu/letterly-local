import React from 'react'
import { Card } from '@/components/ui/card'
import { Control, Controller } from 'react-hook-form'
import { getSkillsAxisLabels } from '../utils/getSkillsAxisValue'

interface SkillsBoxProps {
  name: string
  value: number
  onChange?: (value: number) => void
  average?: number
  maxValue: number
  readOnly?: boolean
  isOverall?: boolean
  isStudent?: boolean
  control?: Control
}

const MIN_VALUE = 0
const STEP_VALUE = 1

export const SkillsBox: React.FC<SkillsBoxProps> = ({
  name,
  value,
  onChange,
  average,
  maxValue,
  isStudent = false,
  readOnly = false,
  isOverall = false,
  control
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!readOnly && onChange) {
      onChange(parseFloat(e.target.value))
    }
  }

  const getPosition = (val: number) => ((val - MIN_VALUE) / (maxValue - MIN_VALUE)) * 100
  const getAverageLabelPosition = (val: number) => Math.max(Math.min(getPosition(val), 95), 5)

  return (
    <Card className="w-full max-w-2xl p-6 mb-4">
      <div className="flex justify-between items-center mb-4 text-gray-500">
        <p className="text-sm font-bold">{name}</p>
        <div className="text-right">
          <span className="text-sm">Result: {value.toFixed(1)}</span>
        </div>
      </div>
      <div className="relative mb-6 h-4">
        {!isOverall && !readOnly && !isStudent && (
          <Controller
            name={name}
            control={control}
            render={({ field }) => (
              <>
                <input
                  type="range"
                  min={MIN_VALUE}
                  max={maxValue}
                  step={STEP_VALUE}
                  className="absolute w-full h-2 opacity-0 cursor-pointer z-10"
                  {...field}
                  onChange={(e) => {
                    field.onChange(e)
                    handleChange(e)
                  }}
                />
              </>
            )}
          />
        )}
        {isOverall && !isStudent && (
          <Controller
            name={name}
            control={control}
            render={({ field }) => (
              <>
                <input type="hidden" min={MIN_VALUE} max={maxValue} {...field} value={value} />
              </>
            )}
          />
        )}
        <div className="absolute w-full h-2 bg-gray-200 rounded-full top-1/2 -translate-y-1/2"></div>
        <div
          className={`absolute h-2 rounded-full top-1/2 -translate-y-1/2 pointer-events-none ${isOverall ? 'bg-primary' : 'bg-secondary'}`}
          style={{ width: `${getPosition(value)}%`, left: 0 }}
        />
        {!isStudent && (
          <div
            className={`absolute w-4 h-4 border-2 rounded-full top-1/2 -translate-y-1/2 -ml-2 ${isOverall ? 'bg-primary border-primary' : 'bg-secondary border-secondary'}`}
            style={{ left: `${getPosition(value)}%` }}
          />
        )}
        {average && (
          <>
            <div
              className={`absolute w-0.5 h-6 ${readOnly ? 'bg-secondary' : 'bg-gray-400'} -translate-y-1`}
              style={{ left: `${getPosition(average)}%` }}
            />
            <div
              className="absolute text-xs text-gray-500 top-full mt-1 transform -translate-x-1/2 whitespace-nowrap"
              style={{ left: `${getAverageLabelPosition(average)}%` }}
            >
              Average {average.toFixed(1)}
            </div>
          </>
        )}
      </div>
      <div className="flex justify-between text-sm text-gray-500 relative h-5">
        {getSkillsAxisLabels(maxValue, MIN_VALUE).map((num) => (
          <span
            key={num}
            className="absolute transform -translate-x-1/2 top-0"
            style={{ left: `${getPosition(num)}%` }}
          >
            {num}
          </span>
        ))}
      </div>
    </Card>
  )
}
