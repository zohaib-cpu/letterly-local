'use client'

import React from 'react'

interface NavigationWrapperProps {
  children: React.ReactNode
  backgroundBanner: React.ReactNode
}

export const NavigationWrapper: React.FC<NavigationWrapperProps> = ({
  children,
  backgroundBanner
}) => {
  return (
    <header className="flex bg-cover bg-center items-center h-[107px] text-white justify-between relative z-30">
      <div
        className="absolute h-[107px]"
        style={{
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100vw',
          top: 0
        }}
      >
        {backgroundBanner}
      </div>
      <div className="relative z-10 flex items-center justify-between w-full px-2">{children}</div>
    </header>
  )
}
