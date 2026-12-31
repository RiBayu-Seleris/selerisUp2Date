import CardTilt from '@/components/reusable/CardTilt'
import CardSlide from '@/components/reusable/CardSlide'
import { classNames } from '@/utils/classNames'
import styles from './ClientCardFrameProduct.module.css'

export interface ClientCardFrameProductProps {
  clientLogos: string[]
}

const COLUMNS_PER_ROW = 5

const ROW_LAYOUT_BY_LENGTH: Record<number, string> = {
  1: 'grid-cols-1 max-w-[240px] px-2 lg:px-10 xl:px-2',
  2: 'grid-cols-2 max-w-[600px] px-10',
  3: 'grid-cols-3 max-w-[1024px]',
  4: 'grid-cols-4 max-w-[1200px]',
}

const FULL_ROW_LAYOUT = 'grid-cols-5 max-w-[1400px]'

function chunkArray<Item>(items: Item[], size: number) {
  const chunks: Item[][] = []
  for (let start = 0; start < items.length; start += size) {
    chunks.push(items.slice(start, start + size))
  }
  return chunks
}

export default function ClientCardFrameProduct({ clientLogos }: ClientCardFrameProductProps) {
  const partnerChunks = chunkArray(clientLogos, COLUMNS_PER_ROW)

  return (
    <>
      {partnerChunks.map((row, rowIndex) => (
        <div
          key={'row-' + rowIndex}
          className={classNames('hidden lg:grid mt-0 gap-x-5 py-4 mx-auto w-full', [
            ROW_LAYOUT_BY_LENGTH[row.length] ?? FULL_ROW_LAYOUT,
          ])}
        >
          {row.map((logo, index) => (
            <div key={`${rowIndex}-${index}`} className="flex items-center justify-center">
              <CardTilt image={logo} className="w-full" />
            </div>
          ))}
        </div>
      ))}
      <div className="block lg:hidden overflow-hidden">
        <div className={classNames(styles.marqueeTrack, styles.animationRow, 'mt-8')}>
          <div className="flex gap-x-6 w-max pb-5">
            {clientLogos.map((logo, index) => (
              <CardSlide key={'a-' + index} image={logo} />
            ))}
            {clientLogos.map((logo, index) => (
              <CardSlide key={'b-' + index} image={logo} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
