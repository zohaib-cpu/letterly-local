import React from 'react'

export const SharingOptionsWidget: React.FC<{ popup: boolean }> = (props) => {
  const { popup } = props

  return (
    <sharing-options-widget
      style={{
        display: 'flex',
        justifyContent: 'center',
        marginTop: '6px'
      }}
      ucid="21k8QVItWBdxBqu21xQ8URr2wuA"
      popup={popup ? 'true' : 'false'}
    ></sharing-options-widget>
  )
}
