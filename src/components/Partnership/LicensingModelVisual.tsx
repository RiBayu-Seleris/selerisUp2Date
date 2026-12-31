import type { HTMLAttributes } from 'react'
import BrandVisual from '@/components/Solutions/FeatureVisuals/BrandVisual'
import CodeVisual from '@/components/Solutions/FeatureVisuals/CodeVisual'
import HubVisual from '@/components/Solutions/FeatureVisuals/HubVisual'
import PanelBarsVisual from '@/components/Solutions/FeatureVisuals/PanelBarsVisual'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import '@/components/Solutions/FeatureVisuals/sharedVisual.css'

export interface LicensingModelVisualProps extends HTMLAttributes<HTMLDivElement> {
  feature: SolutionKeyFeature
  textKey: string
}

export default function LicensingModelVisual(props: LicensingModelVisualProps) {
  const { feature, textKey, ...attributes } = props

  switch (feature.visual) {
    case 'code':
      return <CodeVisual feature={feature} textKey={textKey} {...attributes} />
    case 'brand':
      return <BrandVisual feature={feature} textKey={textKey} {...attributes} />
    case 'hub':
      return <HubVisual feature={feature} textKey={textKey} {...attributes} />
    case 'panelBars':
      return <PanelBarsVisual feature={feature} textKey={textKey} {...attributes} />
    default:
      return null
  }
}
