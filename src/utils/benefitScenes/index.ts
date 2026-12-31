import { drawAccessScene } from '@/utils/benefitScenes/accessScene'
import { drawCostScene } from '@/utils/benefitScenes/costScene'
import { drawDetectScene } from '@/utils/benefitScenes/detectScene'
import { drawLinkScene } from '@/utils/benefitScenes/linkScene'
import { drawOrbitScene } from '@/utils/benefitScenes/orbitScene'
import { drawRiskScene } from '@/utils/benefitScenes/riskScene'
import { drawSpeedScene } from '@/utils/benefitScenes/speedScene'
import { drawTiersScene } from '@/utils/benefitScenes/tiersScene'
import { drawTrendScene } from '@/utils/benefitScenes/trendScene'

export interface BenefitPalette {
  ink: string
  green: string
  card: string
}

export interface BenefitScene {
  draw: (context: CanvasRenderingContext2D, palette: BenefitPalette, seconds: number) => void
  stillSeconds: number
}

export type BenefitSceneName = 'cost' | 'speed' | 'risk' | 'access' | 'trend' | 'detect' | 'tiers' | 'link' | 'orbit'
export type BenefitPalettes = Record<'light' | 'dark', BenefitPalette>

export const BENEFIT_SCENES: Record<BenefitSceneName, BenefitScene> = {
  cost: { draw: drawCostScene, stillSeconds: 3.2 },
  speed: { draw: drawSpeedScene, stillSeconds: 1.6 },
  risk: { draw: drawRiskScene, stillSeconds: 5 },
  access: { draw: drawAccessScene, stillSeconds: 5 },
  trend: { draw: drawTrendScene, stillSeconds: 5.6 },
  detect: { draw: drawDetectScene, stillSeconds: 3 },
  tiers: { draw: drawTiersScene, stillSeconds: 0.9 },
  link: { draw: drawLinkScene, stillSeconds: 3.6 },
  orbit: { draw: drawOrbitScene, stillSeconds: 1 },
}

export const BENEFIT_PALETTES: BenefitPalettes = {
  light: { ink: '24,44,60', green: '26,178,79', card: '#fff' },
  dark: { ink: '226,232,240', green: '61,220,132', card: '#1d1f23' },
}
