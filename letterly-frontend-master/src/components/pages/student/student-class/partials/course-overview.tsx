'use client'

import React from 'react'
import { useClassData } from '../hooks/useClassData'

export const CourseOverview: React.FC = () => {
  const { rawData, isPending, isError } = useClassData()

  if (isPending || isError || !rawData) {
    return null
  }

  const classOverview = (rawData as any).classOverview

  if (!classOverview) {
    return (
      <div className="mb-12">
        <div className="mb-4">
          <h2 className="text-2xl font-semibold mb-2">Course Overview</h2>
        </div>
        <p className="text-sm text-black">No overview available.</p>
      </div>
    )
  }

  // Format the classOverview text - preserve line breaks and bullet points
  const formatClassOverview = (text: string) => {
    // Split by double line breaks for paragraphs
    const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim())

    return paragraphs.map((paragraph, index) => {
      const trimmed = paragraph.trim()
      // Check if paragraph contains bullet points
      const lines = trimmed.split('\n').filter((line) => line.trim())
      const hasBullets = lines.some((line) => /^[•\-\*]\s/.test(line.trim()))

      if (hasBullets) {
        return (
          <ul key={index} className="space-y-2 text-sm text-black mt-2 pl-4">
            {lines.map((line, lineIndex) => {
              const trimmedLine = line.trim()
              // Check if line already has a bullet point
              const bulletMatch = trimmedLine.match(/^[•\-\*]\s(.+)$/)
              if (bulletMatch) {
                return (
                  <li key={lineIndex} className="flex items-start text-black">
                    <span className="mr-2">•</span>
                    <span className="!text-black">{bulletMatch[1]}</span>
                  </li>
                )
              }
              // Line without bullet - add one
              return (
                <li key={lineIndex} className="flex items-start text-black">
                  <span className="mr-2">•</span>
                  <span className="!text-black">{trimmedLine}</span>
                </li>
              )
            })}
          </ul>
        )
      }

      // Regular paragraph - preserve line breaks within paragraph
      return (
        <p key={index} className="text-sm whitespace-pre-wrap" style={{ color: '#000000' }}>
          {trimmed}
        </p>
      )
    })
  }

  return (
    <div className="mb-12">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold mb-2">Course Overview</h2>
      </div>
      <div className="space-y-2">{formatClassOverview(classOverview)}</div>
    </div>
  )
}
