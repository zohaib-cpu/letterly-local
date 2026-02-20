import React from 'react'

export const FullProgressWidget: React.FC<{ popup: boolean }> = (props) => {
  const { popup } = props

  return (
    <progress-tracking-widget
      ucid="21k8QVItWBdxBqu21xQ8URr2wuA"
      popup={popup ? 'true' : 'false'}
    ></progress-tracking-widget>
  )
}
