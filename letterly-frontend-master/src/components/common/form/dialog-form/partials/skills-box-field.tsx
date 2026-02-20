import React from 'react'
import { Card } from '@/components/ui/card'
import { Control, Controller, Path, FieldValues } from 'react-hook-form'
import { getSkillsAxisLabels } from '../utils/getSkillsAxisValue'

interface SkillsBoxFieldProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>
  control: Control<TFieldValues>
  readOnly?: boolean
  isOverall?: boolean
  average?: number
  classificationName?: string
  maxValue: number
}

const MIN_VALUE = 0
const STEP_VALUE = 1

export function SkillsBoxField<TFieldValues extends FieldValues>({
  name,
  control,
  maxValue,
  readOnly = false,
  isOverall = false,
  average,
  classificationName
}: SkillsBoxFieldProps<TFieldValues>) {
  const getPosition = (val: number) => ((val - MIN_VALUE) / (maxValue - MIN_VALUE)) * 100
  const getAverageLabelPosition = (val: number) => Math.max(Math.min(getPosition(val), 95), 5)

  return (
    <Card className="w-full max-w-2xl p-6 mb-4">
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <React.Fragment>
            <div className="flex justify-between items-center mb-4 text-gray-500">
              <p className="text-sm font-bold">
                {classificationName || (isOverall ? 'Overall Rating' : name)}
              </p>
              <div className="text-right">
                <span className="text-sm">Result: {Number(field.value).toFixed(1)}</span>
              </div>
            </div>
            <div className="relative mb-6 h-4">
              {!isOverall && !readOnly && (
                <input
                  type="range"
                  min={MIN_VALUE}
                  max={maxValue}
                  step={STEP_VALUE}
                  className="absolute w-full h-2 opacity-0 cursor-pointer z-10"
                  {...field}
                  onChange={(e) => field.onChange(parseFloat(e.target.value))}
                />
              )}
              <div className="absolute w-full h-2 bg-gray-200 rounded-full top-1/2 -translate-y-1/2"></div>
              <div
                className={`absolute h-2 rounded-full top-1/2 -translate-y-1/2 pointer-events-none ${
                  isOverall ? 'bg-primary' : 'bg-secondary'
                }`}
                style={{ width: `${getPosition(Number(field.value))}%`, left: 0 }}
              />
              <div
                className={`absolute w-4 h-4 border-2 rounded-full top-1/2 -translate-y-1/2 -ml-2 ${
                  isOverall ? 'bg-primary border-primary' : 'bg-secondary border-secondary'
                }`}
                style={{ left: `${getPosition(Number(field.value))}%` }}
              />
              {average && (
                <>
                  <div
                    className={`absolute w-0.5 h-6 ${
                      readOnly ? 'bg-secondary' : 'bg-gray-400'
                    } -translate-y-1`}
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
          </React.Fragment>
        )}
      />
    </Card>
  )
}
