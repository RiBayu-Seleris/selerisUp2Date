export interface RoadmapMilestone {
  quarters: number | null
  logo: string | null
  key: string
  contentCount: number
}

export interface RoadmapYear {
  year: number
  data: RoadmapMilestone[]
}

export const roadmapData: RoadmapYear[] = [
  {
    year: 2025,
    data: [
      {
        quarters: 3,
        logo: null,
        key: 'auto-claim',
        contentCount: 3,
      },
      {
        quarters: 4,
        logo: null,
        key: 'liexpose',
        contentCount: 3,
      },
    ],
  },
  {
    year: 2026,
    data: [
      {
        quarters: 1,
        logo: null,
        key: 'credit',
        contentCount: 3,
      },
      {
        quarters: 2,
        logo: null,
        key: 'propscan',
        contentCount: 3,
      },
      {
        quarters: 3,
        logo: null,
        key: 'fraudguard',
        contentCount: 3,
      },
      {
        quarters: 4,
        logo: null,
        key: 'vitalscan',
        contentCount: 3,
      },
    ],
  },
  {
    year: 2027,
    data: [
      {
        quarters: null,
        logo: null,
        key: 'enterprise-suite',
        contentCount: 3,
      },
    ],
  },
  {
    year: 2028,
    data: [
      {
        quarters: null,
        logo: null,
        key: 'intelligence-hub',
        contentCount: 3,
      },
    ],
  },
]
