import { useState, useEffect } from 'react'

/**
 * Hook to manage coach image error state
 * Resets error state when coach ID or profile picture changes
 * @param coachId - The coach's ID
 * @param profilePicture - The coach's profile picture URL (can be null)
 * @returns Object containing coachImageError state and setCoachImageError function
 */
export const useCoachImageError = (coachId?: number, profilePicture?: string | null) => {
  const [coachImageError, setCoachImageError] = useState(false)

  useEffect(() => {
    setCoachImageError(false)
  }, [coachId, profilePicture])

  return { coachImageError, setCoachImageError }
}
