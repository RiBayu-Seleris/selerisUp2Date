import type { GlobeMode } from '@/Data/SolutionGlobe'
import type { BenefitSceneName } from '@/utils/benefitScenes'

export type SolutionFeatureTone = 'low' | 'medium' | 'high'

export interface SolutionChecklistItem {
  initial: string
  tone: SolutionFeatureTone
}

export interface SolutionScoreRow extends SolutionChecklistItem {
  score: number
}

export interface SolutionPanelBar {
  share: number
  isHighlighted?: boolean
}

export type SolutionCodeToken =
  | {
      kind: 'comment'
      text?: undefined
    }
  | {
      kind?: 'value'
      text: string
    }

export type SolutionKeyFeature =
  | { visual: 'scan' | 'flow' | 'face' | 'crowd' | 'alarm' | 'hub' | 'brand' }
  | {
      visual: 'scoreTable'
      rows: SolutionScoreRow[]
      isWide?: boolean
    }
  | {
      visual: 'checklist'
      items: SolutionChecklistItem[]
    }
  | {
      visual: 'panelBars'
      bars: SolutionPanelBar[]
    }
  | {
      visual: 'gauge'
      share: number
    }
  | {
      visual: 'trend'
      line: string
      baseline: string
    }
  | {
      visual: 'code'
      lines: SolutionCodeToken[][]
    }

export interface SolutionDashboard {
  scorePercent: number
  rows: { tone: 'normal' | 'attention' }[]
}

export interface SolutionShowcase {
  dashboard: SolutionDashboard
  keyFeatures: SolutionKeyFeature[]
  globe: {
    mode: GlobeMode
    featureCount: number
  }
  benefitScenes: BenefitSceneName[]
}

const SDK_SAMPLE_LINES: SolutionCodeToken[][] = [
  [{ kind: 'comment' }],
  [{ text: 'import Seleris from ' }, { text: '"rppg-sdk"', kind: 'value' }],
  [],
  [{ text: 'const scan = Seleris.scan({' }],
  [{ text: '  camera: ' }, { text: '"front"', kind: 'value' }, { text: ',' }],
  [{ text: '  seconds: ' }, { text: '60', kind: 'value' }],
  [{ text: '})' }],
  [{ text: 'scan.onResult(showReport)' }],
]

export const SOLUTION_SHOWCASES: Record<string, SolutionShowcase | undefined> = {
  'ai-powered': {
    dashboard: {
      scorePercent: 38,
      rows: [{ tone: 'normal' }, { tone: 'normal' }, { tone: 'attention' }, { tone: 'normal' }, { tone: 'normal' }],
    },
    keyFeatures: [
      { visual: 'scan' },
      { visual: 'flow' },
      {
        visual: 'scoreTable',
        rows: [
          { initial: 'A', tone: 'low', score: 18 },
          { initial: 'B', tone: 'medium', score: 46 },
          { initial: 'C', tone: 'low', score: 24 },
          { initial: 'D', tone: 'high', score: 78 },
          { initial: 'E', tone: 'medium', score: 52 },
        ],
      },
      {
        visual: 'checklist',
        items: [
          { initial: 'O', tone: 'low' },
          { initial: 'A', tone: 'low' },
          { initial: 'F', tone: 'low' },
          { initial: 'I', tone: 'low' },
          { initial: 'R', tone: 'low' },
        ],
      },
    ],
    globe: { mode: 'asean', featureCount: 1 },
    benefitScenes: ['cost', 'speed', 'risk', 'access'],
  },
  'mobile-health': {
    dashboard: {
      scorePercent: 22,
      rows: [{ tone: 'normal' }, { tone: 'normal' }, { tone: 'normal' }, { tone: 'normal' }, { tone: 'attention' }],
    },
    keyFeatures: [
      { visual: 'scan' },
      {
        visual: 'panelBars',
        bars: [{ share: 82, isHighlighted: true }, { share: 22 }, { share: 34 }],
      },
      { visual: 'gauge', share: 38 },
      { visual: 'face' },
    ],
    globe: { mode: 'vitals', featureCount: 2 },
    benefitScenes: ['access', 'trend', 'detect', 'tiers'],
  },
  'corporate-wellness': {
    dashboard: {
      scorePercent: 31,
      rows: [{ tone: 'normal' }, { tone: 'normal' }, { tone: 'attention' }, { tone: 'normal' }, { tone: 'normal' }],
    },
    keyFeatures: [
      {
        visual: 'panelBars',
        bars: [{ share: 68, isHighlighted: true }, { share: 24 }, { share: 8 }],
      },
      { visual: 'crowd' },
      {
        visual: 'scoreTable',
        isWide: true,
        rows: [
          { initial: 'A', tone: 'low', score: 18 },
          { initial: 'B', tone: 'medium', score: 46 },
          { initial: 'C', tone: 'high', score: 78 },
          { initial: 'D', tone: 'low', score: 24 },
          { initial: 'E', tone: 'medium', score: 52 },
        ],
      },
      { visual: 'flow' },
    ],
    globe: { mode: 'vitals', featureCount: 2 },
    benefitScenes: ['speed', 'detect', 'risk', 'trend'],
  },
  'remote-patient-monitoring': {
    dashboard: {
      scorePercent: 54,
      rows: [{ tone: 'normal' }, { tone: 'normal' }, { tone: 'normal' }, { tone: 'normal' }, { tone: 'attention' }],
    },
    keyFeatures: [
      { visual: 'scan' },
      { visual: 'alarm' },
      { visual: 'hub' },
      {
        visual: 'trend',
        line: 'M0 122L50 112 100 116 150 92 200 84 250 62 300 54 350 36 400 30',
        baseline: 'M0 50H400',
      },
    ],
    globe: { mode: 'vitals', featureCount: 2 },
    benefitScenes: ['access', 'detect', 'orbit', 'link'],
  },
  'biological-age': {
    dashboard: {
      scorePercent: 38,
      rows: [{ tone: 'normal' }, { tone: 'normal' }, { tone: 'normal' }, { tone: 'normal' }, { tone: 'attention' }],
    },
    keyFeatures: [
      {
        visual: 'scoreTable',
        isWide: true,
        rows: [
          { initial: 'A', tone: 'low', score: 38 },
          { initial: 'B', tone: 'medium', score: 46 },
          { initial: 'C', tone: 'low', score: 34 },
          { initial: 'D', tone: 'high', score: 63 },
          { initial: 'E', tone: 'medium', score: 51 },
        ],
      },
      { visual: 'gauge', share: 38 },
      {
        visual: 'trend',
        line: 'M0 28L57 34 114 44 171 50 228 72 285 82 342 100 400 112',
        baseline: 'M0 28L400 14',
      },
      {
        visual: 'panelBars',
        bars: [{ share: 38, isHighlighted: true }, { share: 58 }, { share: 78 }],
      },
    ],
    globe: { mode: 'vitals', featureCount: 1 },
    benefitScenes: ['risk', 'orbit', 'access', 'trend'],
  },
  'population-health': {
    dashboard: {
      scorePercent: 35,
      rows: [{ tone: 'normal' }, { tone: 'normal' }, { tone: 'attention' }, { tone: 'normal' }, { tone: 'normal' }],
    },
    keyFeatures: [
      { visual: 'crowd' },
      { visual: 'flow' },
      {
        visual: 'checklist',
        items: [
          { initial: 'P', tone: 'low' },
          { initial: 'N', tone: 'low' },
          { initial: 'H', tone: 'low' },
          { initial: 'C', tone: 'low' },
          { initial: 'M', tone: 'low' },
        ],
      },
      { visual: 'hub' },
    ],
    globe: { mode: 'indonesia', featureCount: 1 },
    benefitScenes: ['orbit', 'detect', 'access', 'link'],
  },
  'b2b-partnership': {
    dashboard: {
      scorePercent: 80,
      rows: [{ tone: 'normal' }, { tone: 'normal' }, { tone: 'normal' }, { tone: 'attention' }, { tone: 'normal' }],
    },
    keyFeatures: [
      { visual: 'code', lines: SDK_SAMPLE_LINES },
      { visual: 'brand' },
      { visual: 'hub' },
      {
        visual: 'panelBars',
        bars: [{ share: 50, isHighlighted: true }, { share: 50 }],
      },
    ],
    globe: { mode: 'regions', featureCount: 1 },
    benefitScenes: ['tiers', 'link', 'access', 'orbit'],
  },
}
