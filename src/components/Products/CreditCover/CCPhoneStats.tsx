import phone from '@/assets/Products/images/Credit-Cover/about-cc.png'
import { useI18n } from '@/i18n'

const CENTER_X = 186
const CENTER_Y = 207
const OUTER_RADIUS = 44
const INNER_RADIUS = 29

function polarPoint(radius: number, degree: number): string {
  const radian = ((degree - 90) * Math.PI) / 180
  const x = CENTER_X + radius * Math.cos(radian)
  const y = CENTER_Y + radius * Math.sin(radian)
  return `${x.toFixed(2)} ${y.toFixed(2)}`
}

function donutSlice(start: number, end: number): string {
  return [
    `M ${polarPoint(OUTER_RADIUS, start)}`,
    `A ${OUTER_RADIUS} ${OUTER_RADIUS} 0 0 1 ${polarPoint(OUTER_RADIUS, end)}`,
    `L ${polarPoint(INNER_RADIUS, end)}`,
    `A ${INNER_RADIUS} ${INNER_RADIUS} 0 0 0 ${polarPoint(INNER_RADIUS, start)}`,
    'Z',
  ].join(' ')
}

const segments = [
  { color: '#2158EF', path: donutSlice(0, 105), value: 25, x: 218, y: 193 },
  { color: '#2AB857', path: donutSlice(105, 185), value: 2, x: 207, y: 239 },
  { color: '#FBD90D', path: donutSlice(185, 226), value: 0, x: 170, y: 242 },
  { color: '#A54BE6', path: donutSlice(226, 254), value: 0, x: 155, y: 228 },
  { color: '#CE2727', path: donutSlice(254, 360), value: 3, x: 153, y: 193 },
]

const legend = [
  { key: 'preferred', color: '#2158EF', y: 175 },
  { key: 'standard', color: '#2AB857', y: 191 },
  { key: 'substandard', color: '#FBD90D', y: 207 },
  { key: 'postponed', color: '#A54BE6', y: 223 },
  { key: 'declined', color: '#CE2727', y: 239 },
]

export default function CCPhoneStats() {
  const { t } = useI18n()
  return (
    <div className="flex flex-col items-center gap-y-3 w-full">
      <svg
        viewBox="0 0 515 516"
        className="block h-[270px] w-auto max-w-full md:h-auto md:w-full md:max-w-[515px] font-poppins"
        role="img"
        aria-label={t('products.creditCover.appScreen.alt')}
      >
        <image href={phone} x="0" y="0" width="515" height="516" />
        <rect x="117" y="110" width="285" height="161" rx="10" fill="#FFFFFF" />
        <text x="136" y="136" fontSize="10.4" fontWeight="500" fill="#374151">
          {t('products.creditCover.appScreen.title')}
        </text>
        <text x="136" y="150.5" fontSize="8.6" fill="#9CA3AF">
          {t('products.creditCover.appScreen.subtitle')}
        </text>
        {segments.map((segment) => (
          <path key={segment.color} d={segment.path} fill={segment.color} stroke="#FFFFFF" strokeWidth="0.8" />
        ))}
        {segments.map((segment) => (
          <text
            key={`value-${segment.color}`}
            x={segment.x}
            y={segment.y}
            fontSize="5.6"
            fill="#FFFFFF"
            textAnchor="middle"
          >
            {segment.value}
          </text>
        ))}
        <text x="186" y="206" fontSize="16.5" fontWeight="600" fill="#374151" textAnchor="middle">
          {' '}
          30{' '}
        </text>
        <text x="186" y="222" fontSize="10" fill="#9CA3AF" textAnchor="middle">
          {' '}
          Total{' '}
        </text>
        {legend.map((item) => (
          <g key={item.key}>
            <circle cx="280.5" cy={item.y} r="2.6" fill={item.color} />
            <text x="288.5" y={item.y + 3} fontSize="8.6" fill="#4B5563">
              {t(`products.creditCover.appScreen.legend.${item.key}`)}
            </text>
          </g>
        ))}
      </svg>
      <p className="text-[#878787] text-[12px] lg:text-[13px] text-center">
        {t('products.creditCover.appScreen.sample')}
      </p>
    </div>
  )
}
