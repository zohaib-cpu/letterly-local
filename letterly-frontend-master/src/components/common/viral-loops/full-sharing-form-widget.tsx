import React from 'react'

export const FullSharingFormWidget: React.FC<{ popup: boolean }> = (props) => {
  const { popup } = props
  return (
    <form-widget ucid="21k8QVItWBdxBqu21xQ8URr2wuA" popup={popup ? 'true' : 'false'}></form-widget>
  )
}
