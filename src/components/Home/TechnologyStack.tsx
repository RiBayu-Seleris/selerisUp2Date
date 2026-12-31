import type { ComponentPropsWithRef, CSSProperties } from 'react'
import lapis1 from '@/assets/images/technology/layer-1.png'
import lapis2 from '@/assets/images/technology/layer-2.png'
import lapis3 from '@/assets/images/technology/layer-3.png'
import lapis4 from '@/assets/images/technology/layer-4.png'
import { classNames } from '@/utils/classNames'
import styles from './TechnologyStack.module.css'

export interface TechnologyStackProps extends ComponentPropsWithRef<'div'> {
  aktif?: number
  onSorot?: (index: number) => void
  onLepas?: () => void
}

const lapisan = [lapis1, lapis2, lapis3, lapis4]
const KANVAS_LEBAR = 731
const KANVAS_TINGGI = 424
const JARAK = 100
const TINGGI_TOTAL = KANVAS_TINGGI + (lapisan.length - 1) * JARAK
const KOSONG_ATAS = 0.0991792 * KANVAS_LEBAR
const TINGGI_TAMPAK = TINGGI_TOTAL - KOSONG_ATAS
const TINDIH = `${(((JARAK - KANVAS_TINGGI) / KANVAS_LEBAR) * 100).toFixed(4)}%`
const SILUET = 'polygon(49.4% 16.7%, 85.3% 52.9%, 85.3% 64.6%, 49.4% 99.8%, 13.5% 64.6%, 13.5% 52.9%)'

function gayaPelat(index: number): CSSProperties {
  return { marginTop: index === 0 ? '0' : TINDIH, zIndex: lapisan.length - index }
}

export default function TechnologyStack(props: TechnologyStackProps) {
  const { aktif = 0, onSorot, onLepas, onMouseLeave, className, style, ...rootProps } = props

  return (
    <div
      className={classNames('tumpukan flex items-center justify-center', className)}
      style={{ aspectRatio: `${KANVAS_LEBAR} / ${TINGGI_TAMPAK}`, '--siluet': SILUET, ...style } as CSSProperties}
      onMouseLeave={(event) => {
        onLepas?.()
        onMouseLeave?.(event)
      }}
      {...rootProps}
    >
      <div className="relative w-full" style={{ marginTop: `${(-KOSONG_ATAS / KANVAS_LEBAR) * 100}%` }}>
        {lapisan.map((sumber, index) => (
          <img
            key={index}
            src={sumber}
            alt=""
            aria-hidden="true"
            className={classNames(styles.pelat, 'relative block w-full', { [styles.nyala]: aktif === index })}
            style={gayaPelat(index)}
          />
        ))}
        <div className={classNames(styles.zonaSorot, 'absolute inset-0')} aria-hidden="true">
          {lapisan.map((_, index) => (
            <div
              key={`zona-${index}`}
              className={classNames(styles.zona, { [styles.nyala]: aktif === index })}
              style={{ ...gayaPelat(index), aspectRatio: `${KANVAS_LEBAR} / ${KANVAS_TINGGI}` }}
              onMouseEnter={() => onSorot?.(index)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
