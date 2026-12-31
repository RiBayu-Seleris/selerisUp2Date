import { useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import CardTilt from '@/components/reusable/CardTilt'
import { partnerLogos, partnerLogosDark } from '@/Data/Partners-Clients/PartnerList'
import { clientLogos, clientLogosDark } from '@/Data/Partners-Clients/ClientList'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface PartnersClientsProps extends ComponentPropsWithRef<'div'> {}

const intervalTime = 3000
const columnsPerRow = 5
const columnClasses = ['grid-cols-1', 'grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5']

function chunkArray(array: string[], size: number): string[][] {
  const result: string[][] = []
  for (let index = 0; index < array.length; index += size) {
    result.push(array.slice(index, index + size))
  }
  return result
}

const partnerChunks = chunkArray(partnerLogos, columnsPerRow)
const clientChunks = chunkArray(clientLogos, columnsPerRow)
const partnerChunksDark = chunkArray(partnerLogosDark, columnsPerRow)
const clientChunksDark = chunkArray(clientLogosDark, columnsPerRow)

export default function PartnersClients(props: PartnersClientsProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()
  const [showPartners, setShowPartners] = useState(true)
  const progress = useRef(0)
  const isHovered = useRef(false)

  useEffect(() => {
    const step = 100 / (intervalTime / 100)
    const progressInterval = setInterval(() => {
      if (isHovered.current) return
      progress.current += step
      if (progress.current >= 100) {
        progress.current = 0
        setShowPartners((visible) => !visible)
      }
    }, 100)
    return () => clearInterval(progressInterval)
  }, [])

  function showList(partners: boolean) {
    setShowPartners(partners)
    progress.current = 0
  }

  function renderLogos(rows: string[][], visible: boolean, rowPrefix: 'row-' | 'client-row-') {
    return (
      <div
        className={classNames(
          'col-start-1 row-start-1 flex flex-col items-center gap-6 transition-opacity duration-500',
          visible ? 'opacity-100 delay-500' : 'opacity-0 pointer-events-none',
        )}
        aria-hidden={!visible}
      >
        {rows.map((row, rowIndex) => (
          <div
            key={`${rowPrefix}${rowIndex}`}
            className={classNames(
              'grid gap-6',
              columnClasses[row.length - 1] ?? 'grid-cols-5',
              row.length < columnsPerRow ? 'justify-center' : '',
            )}
          >
            {row.map((logo, index) => (
              <div key={`${rowIndex}-${index}`} className="flex items-center justify-center">
                <CardTilt
                  image={logo}
                  onMouseEnter={() => {
                    isHovered.current = true
                  }}
                  onMouseLeave={() => {
                    isHovered.current = false
                  }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div
      className={classNames('flex flex-col relative w-full px-12 py-10 dark:bg-[#17181A]', className)}
      {...rootProps}
    >
      <div className="text-center mb-4">
        <div className="inline-flex gap-2 items-end relative text-[20px] font-[400] text-[#89A6BA] dark:text-[#6A6A6A]">
          <span>Seleris</span>
          <div className="relative">
            <span
              className={classNames(
                'cursor-pointer transition-colors',
                showPartners ? 'text-[#2AB857] dark:text-[#FAFAFA]' : 'text-[#89A6BA] dark:text-[#6A6A6A]',
              )}
              onClick={() => showList(true)}
            >
              {t('home.partners.partners')}
            </span>
          </div>
          <span>&amp;</span>
          <div className="relative">
            <span
              className={classNames(
                'cursor-pointer transition-colors',
                !showPartners ? 'text-[#2AB857] dark:text-[#FAFAFA]' : 'text-[#89A6BA] dark:text-[#6A6A6A]',
              )}
              onClick={() => showList(false)}
            >
              {t('home.partners.clients')}
            </span>
          </div>
        </div>
      </div>
      <div className="grid mt-5 dark:hidden">
        {renderLogos(partnerChunks, showPartners, 'row-')}
        {renderLogos(clientChunks, !showPartners, 'client-row-')}
      </div>
      <div className="hidden dark:grid mt-5">
        {renderLogos(partnerChunksDark, showPartners, 'row-')}
        {renderLogos(clientChunksDark, !showPartners, 'client-row-')}
      </div>
    </div>
  )
}
