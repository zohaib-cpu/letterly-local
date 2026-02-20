import React from 'react'

export default function OrSeparator() {
  return (
    <div className="my-6 flex items-center">
      <div className="flex-grow h-px bg-separator"></div>
      <span className="px-4 text-sm text-gray-500">OR</span>
      <div className="flex-grow h-px bg-separator"></div>
    </div>
  )
}
