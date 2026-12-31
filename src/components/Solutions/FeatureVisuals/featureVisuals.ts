import type { FunctionComponent, HTMLAttributes } from 'react'
import AlarmVisual from '@/components/Solutions/FeatureVisuals/AlarmVisual'
import BrandVisual from '@/components/Solutions/FeatureVisuals/BrandVisual'
import ChecklistVisual from '@/components/Solutions/FeatureVisuals/ChecklistVisual'
import CodeVisual from '@/components/Solutions/FeatureVisuals/CodeVisual'
import CrowdVisual from '@/components/Solutions/FeatureVisuals/CrowdVisual'
import FaceVisual from '@/components/Solutions/FeatureVisuals/FaceVisual'
import FlowVisual from '@/components/Solutions/FeatureVisuals/FlowVisual'
import GaugeVisual from '@/components/Solutions/FeatureVisuals/GaugeVisual'
import HubVisual from '@/components/Solutions/FeatureVisuals/HubVisual'
import PanelBarsVisual from '@/components/Solutions/FeatureVisuals/PanelBarsVisual'
import ScanVisual from '@/components/Solutions/FeatureVisuals/ScanVisual'
import ScoreTableVisual from '@/components/Solutions/FeatureVisuals/ScoreTableVisual'
import TrendVisual from '@/components/Solutions/FeatureVisuals/TrendVisual'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'

export interface FeatureVisualProps<
  VisualName extends SolutionKeyFeature['visual'],
> extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: SolutionKeyFeature & { visual: VisualName }
}

type FeatureVisuals = {
  [VisualName in SolutionKeyFeature['visual']]: FunctionComponent<FeatureVisualProps<VisualName>>
}

export const FEATURE_VISUALS: FeatureVisuals = {
  scan: ScanVisual,
  flow: FlowVisual,
  scoreTable: ScoreTableVisual,
  checklist: ChecklistVisual,
  code: CodeVisual,
  brand: BrandVisual,
  hub: HubVisual,
  panelBars: PanelBarsVisual,
  gauge: GaugeVisual,
  trend: TrendVisual,
  face: FaceVisual,
  crowd: CrowdVisual,
  alarm: AlarmVisual,
}
