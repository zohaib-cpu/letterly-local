'use client'

import Image from 'next/image'
import React, { useCallback } from 'react'
import { cn } from '@/utils/cn'
import { Avatar } from '@/components/ui/avatar'
import { useIsAdmin } from '@/hooks/useIsAdmin'
import AssistantImage from 'public/ai-assistant.webp'

// Declare global zE function for Zendesk
declare global {
  interface Window {
    zE?: (module: string, action: string, ...args: any[]) => void
  }
}

export const ErnieButton = ({ disabled }: { disabled?: boolean }) => {
  const isAdmin = useIsAdmin()

  const handleClick = useCallback(() => {
    if (disabled) return

    // Check if Zendesk is available and open the chat
    if (window.zE) {
      try {
        // Try new Web Widget (Messenger) API first
        window.zE('messenger', 'show')
        window.zE('messenger', 'open')
      } catch (error) {
        // Fallback to classic Web Widget API
        try {
          window.zE('webWidget', 'show')
          window.zE('webWidget', 'open')
        } catch (fallbackError) {
          console.warn('Unable to open Zendesk chat:', fallbackError)
        }
      }
    } else {
      console.warn('Zendesk chat is not available yet')
    }
  }, [disabled])

  // Don't render the button at all for admin users
  if (isAdmin) {
    return null
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        'flex flex-col items-center gap-1 transition-all duration-200',
        disabled ? 'cursor-not-allowed opacity-50' : 'hover:opacity-80'
      )}
      disabled={disabled}
      aria-label="Open chat"
    >
      <Avatar
        className={cn(
          'h-24 w-24 text-4xl bg-avatar border-solid border-4 border-white text-avatar-50 font-black',
          disabled && 'grayscale'
        )}
      >
        <Image
          src={AssistantImage}
          alt="Ernie"
          width={96}
          height={96}
          className="rounded-full"
          priority
        />
      </Avatar>
      <h3 className="text-sm font-bold">Ernie</h3>
      <p className="text-xs text-gray-950">AI Assistant</p>
    </button>
  )
}
