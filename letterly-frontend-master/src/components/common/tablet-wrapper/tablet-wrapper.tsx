import React from 'react'

interface TabletWrapperProps {
  children: React.ReactNode
  className?: string
}

export const TabletWrapper: React.FC<TabletWrapperProps> = ({ children, className = '' }) => {
  return <div className={`tablet-wrapper ${className}`}>{children}</div>
}
