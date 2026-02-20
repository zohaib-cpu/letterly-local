'use client'

import React from 'react'

interface MenuOverlayProps {
  isOpen: boolean
}

export const MenuOverlay: React.FC<MenuOverlayProps> = ({ isOpen }: MenuOverlayProps) => {
  if (!isOpen) return null

  return <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" />
}
