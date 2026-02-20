import React from 'react'

interface StepsProgressProps {
  currentStep: number
  totalSteps: number
}

export const ProgressSteps: React.FC<StepsProgressProps> = ({ currentStep, totalSteps }) => {
  return (
    <div className="flex items-center space-x-2 mb-8 mt-6">
      {Array.from({ length: totalSteps }, (_, index) => (
        <React.Fragment key={index}>
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              index <= currentStep ? 'bg-[#4E46DC] text-white' : 'bg-gray-200 text-gray-500'
            }`}
          >
            {index + 1}
          </div>
          {index < totalSteps - 1 && (
            <div className={`flex-1 h-1 ${index < currentStep ? 'bg-[#4E46DC]' : 'bg-gray-200'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}
