import { useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef, MouseEvent } from 'react'
import { productList } from '@/Data/ProductList'
import Transition from '@/components/motion/Transition'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './ProductSelect.module.css'

export interface ProductOption {
  id: string
  name: string
}

type ProductModelValue = string | number | { id?: string | number; name?: string } | null

export interface ProductSelectProps extends ComponentPropsWithRef<'div'> {
  modelValue?: ProductModelValue
  isOpen?: boolean
  onUpdateModelValue?: (product: ProductOption) => void
  onOpen?: (dropdown: 'product' | null) => void
}

const products: ProductOption[] = productList
  .filter((product) => product.url)
  .map((product) => ({
    id:
      product.formId ??
      product.url
        .replace(/^https?:\/\//, '')
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-|-$/g, ''),
    name: product.name,
  }))

export default function ProductSelect(props: ProductSelectProps) {
  const { modelValue, isOpen = false, onUpdateModelValue, onOpen, className, ...attributes } = props
  const { t } = useI18n()
  const [selectedProduct, setSelectedProduct] = useState<ProductModelValue | undefined>(modelValue || null)
  const previousModelValue = useRef(modelValue)
  const selectedOption = typeof selectedProduct === 'object' ? selectedProduct : null

  useEffect(() => {
    if (Object.is(previousModelValue.current, modelValue)) return
    previousModelValue.current = modelValue
    setSelectedProduct(modelValue)
  }, [modelValue])

  function chooseProduct(product: ProductOption) {
    setSelectedProduct(product)
    onUpdateModelValue?.(product)
    onOpen?.(null)
  }

  function toggleDropdown(event: MouseEvent<HTMLDivElement>) {
    event.stopPropagation()
    onOpen?.('product')
  }

  return (
    <div className={classNames('flex flex-col w-full product-selector-wrapper', className)} {...attributes}>
      <label className="text-sm font-medium text-gray-700 mb-1 dark:text-white">
        {`${t('bookDemo.product')} `}
        <span className="text-red-500">*</span>
      </label>

      <div className="relative">
        <div
          className={classNames(
            'flex justify-between items-center w-full bg-white dark:bg-[#2b2b2b]',
            'border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 cursor-pointer',
            'focus-within:ring-1 focus-within:ring-[#2AB857]',
          )}
          onClick={toggleDropdown}
        >
          <span className="text-gray-800 dark:text-white text-sm truncate">
            {selectedOption?.name || t('bookDemo.selectProduct')}
          </span>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        <Transition name="fade" classes={styles}>
          {isOpen ? (
            <ul
              key="product-options"
              className={classNames(
                'absolute z-20 w-full mt-2 bg-white dark:bg-[#2b2b2b] border border-gray-200 dark:border-gray-600',
                'rounded-md shadow-md max-h-48 overflow-y-auto',
              )}
            >
              {products.map((product) => (
                <li
                  key={product.id}
                  onClick={() => chooseProduct(product)}
                  className={classNames(
                    'px-3 py-2 hover:bg-gray-50 dark:hover:bg-[#3B3B3B] cursor-pointer',
                    'text-sm text-gray-800 dark:text-white',
                  )}
                >
                  {product.name}
                </li>
              ))}
            </ul>
          ) : null}
        </Transition>
      </div>

      <input type="hidden" name="product" value={selectedOption?.id} />
    </div>
  )
}
