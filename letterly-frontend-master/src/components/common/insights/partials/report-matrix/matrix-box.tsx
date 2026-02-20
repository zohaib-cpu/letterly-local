import { cn } from '@/utils/cn'
import { format } from 'date-fns'
import React from 'react'
import { MatrixKnowledgePointType } from '../../utils/transform-for-matrix-view'

export const MatrixBox: React.FC<{ skill: MatrixKnowledgePointType }> = ({ skill }) => {
  const { percentage, knowledgePointName, boxColor, textColor, dulled, lastPracticed } = skill

  return (
    <div
      className={cn(
        'p-2 bg-gray-200 h-full w-full flex flex-col justify-between min-h-[110px] min-w-[116px] max-w-[116px] rounded relative',
        {
          "before:content-[''] before:absolute before:inset-0 before:bg-white before:opacity-30 before:rounded before:pointer-events-none":
            dulled
        }
      )}
      style={boxColor ? { backgroundColor: boxColor } : {}}
    >
      <div
        className="text-xs font-base text-gray-600 relative z-10"
        style={textColor ? { color: textColor } : {}}
      >
        {knowledgePointName}
      </div>
      <div
        className="text-xs font-base text-gray-600 mt-auto relative z-10"
        style={textColor ? { color: textColor } : {}}
      >
        {typeof percentage === 'number' ? `${percentage}%` : 'N/A'}
      </div>
      {lastPracticed && (
        <p className="text-xs relative z-10" style={textColor ? { color: textColor } : {}}>
          {format(new Date(lastPracticed), 'MM/dd/yyyy')}
        </p>
      )}
    </div>
  )
}
