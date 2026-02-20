import React from 'react'
import { CoachWithLabelDto, CoachesDto } from '@/services/LetterlyApi'
import { Button } from '@/components/ui/button'
import { Info } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface EffectiveCoachProps {
  coaches: CoachesDto | undefined
}

export const EffectiveCoach: React.FC<EffectiveCoachProps> = ({ coaches }) => {
  if (!coaches) {
    return <></>
  }

  const entries = Object.entries(coaches)

  const { effectiveCoach, nonEffectiveCoaches } = entries.reduce<{
    effectiveCoach: CoachWithLabelDto | null
    nonEffectiveCoaches: CoachWithLabelDto[]
  }>(
    (acc, [_, value]) => {
      if (value.isEffective === true) {
        acc.effectiveCoach = value
      } else if (value.value) {
        acc.nonEffectiveCoaches.push(value)
      }
      return acc
    },
    {
      effectiveCoach: null,
      nonEffectiveCoaches: []
    }
  )

  return (
    <div className="flex items-center justify-between gap-2">
      <>{effectiveCoach?.value?.fullUserName || ''}</>
      {nonEffectiveCoaches.length > 0 && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 min-w-6 p-0 cursor-help"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                }}
              >
                <Info className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <div className="p-1">
                <p className="font-semibold text-sm">Other Coaches:</p>
                <ul className="text-sm">
                  {nonEffectiveCoaches.map((item, idx) => (
                    <li key={idx} className="py-1">
                      <span className="font-medium">{item.label}:</span> {item.value?.fullUserName}
                    </li>
                  ))}
                </ul>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  )
}
