import { useState } from 'react'
import type { ComponentPropsWithRef, CSSProperties, MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { productList } from '@/Data/ProductList'
import Navlink from '@/components/Navlink'
import Transition from '@/components/motion/Transition'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface FooterProductsProps extends ComponentPropsWithRef<'div'> {
  title: string
  target?: string
}

const half = Math.ceil(productList.length / 2)
const columns = [productList.slice(0, half), productList.slice(half)]

export default function FooterProducts(props: FooterProductsProps) {
  const { title, target = '_self', className, ...rootProps } = props
  const { t } = useI18n()
  const [showUnderConstructionModal, setShowUnderConstructionModal] = useState(false)

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) setShowUnderConstructionModal(false)
  }

  return (
    <div className={classNames('flex flex-col', className)} {...rootProps}>
      <p className="text-[#195279] dark:text-[#FAFAFA] text-[24px] lg:text-[20px] xl:text-[22px] font-medium">
        {title}
      </p>
      <div className="flex gap-x-7 sm:gap-x-10 lg:gap-x-8 xl:gap-x-10">
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className="flex flex-col">
            {column.map((product) => {
              const ProductLink = product.url ? Navlink : 'button'
              const content = (
                <span
                  className={classNames(
                    'flex items-center gap-2 xl:gap-2.5 whitespace-nowrap text-[16px] xl:text-[18px]',
                    'text-[#B8B8B8]',
                  )}
                >
                  <span
                    className={classNames(
                      'flex items-center justify-center shrink-0 w-[26px] h-[26px] xl:w-[30px] xl:h-[30px]',
                      'rounded-[7px] xl:rounded-lg bg-[color:var(--tile)] dark:bg-white/[0.92]',
                    )}
                    style={{ '--tile': product.color + '1A' } as CSSProperties}
                  >
                    <img
                      src={`/assets/images/product-icon/${product.icon}`}
                      alt=""
                      className="w-[18px] h-[18px] xl:w-5 xl:h-5 object-contain"
                    />
                  </span>
                  {` ${product.name}`}
                </span>
              )

              return ProductLink === 'button' ? (
                <ProductLink
                  key={product.name}
                  type="button"
                  className="pt-3.5 xl:pt-4 text-left"
                  onClick={() => setShowUnderConstructionModal(true)}
                >
                  {content}
                </ProductLink>
              ) : (
                <ProductLink key={product.name} href={product.url} target={target} className="pt-3.5 xl:pt-4 text-left">
                  {content}
                </ProductLink>
              )
            })}
          </div>
        ))}
      </div>
      {createPortal(
        <Transition
          enterActiveClass="transition-opacity duration-200 ease-out"
          leaveActiveClass="transition-opacity duration-150 ease-in"
          enterFromClass="opacity-0"
          leaveToClass="opacity-0"
        >
          {showUnderConstructionModal ? (
            <div
              key="shown"
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
              onClick={handleBackdropClick}
            >
              <div
                className={classNames(
                  'relative bg-white dark:bg-[#1D2426] rounded-2xl shadow-xl p-8 w-[90%] max-w-md flex flex-col',
                  'items-center gap-4',
                )}
              >
                <div
                  className={classNames(
                    'w-16 h-16 rounded-full bg-[#ADF9C5] dark:bg-[#2AB857]/20 flex items-center justify-center',
                    'text-4xl',
                  )}
                >
                  {' 🚧 '}
                </div>
                <h2 className="text-[20px] font-[700] text-[#374151] dark:text-white">
                  {t('underConstruction.title')}
                </h2>
                <p className="text-[14px] text-[#9CA3AF] text-center dark:text-[#D1D5DB]">
                  {t('underConstruction.description')}
                </p>
                <button
                  onClick={() => setShowUnderConstructionModal(false)}
                  className={classNames(
                    'mt-2 px-6 py-2 bg-[#2AB857] hover:bg-[#22a04a] text-white text-[14px] font-[600] rounded-xl',
                    'transition-colors duration-200',
                  )}
                >
                  {t('underConstruction.close')}
                </button>
              </div>
            </div>
          ) : null}
        </Transition>,
        document.body,
      )}
    </div>
  )
}
