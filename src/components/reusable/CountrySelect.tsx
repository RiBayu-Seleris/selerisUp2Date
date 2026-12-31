import { useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef, MouseEvent } from 'react'
import Transition from '@/components/motion/Transition'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './CountrySelect.module.css'

export interface CountryOption {
  name: string
  code: string
  flag: string
}

export interface CountrySelectProps extends ComponentPropsWithRef<'div'> {
  modelValue?: CountryOption | null
  isOpen?: boolean
  onUpdateModelValue?: (country: CountryOption) => void
  onOpen?: (dropdown: 'country' | null) => void
}

const COUNTRIES: CountryOption[] = [
  { name: 'Indonesia', code: 'ID', flag: 'https://flagcdn.com/w40/id.png' },
  { name: 'Malaysia', code: 'MY', flag: 'https://flagcdn.com/w40/my.png' },
  { name: 'Singapore', code: 'SG', flag: 'https://flagcdn.com/w40/sg.png' },
]

export default function CountrySelect(props: CountrySelectProps) {
  const { modelValue, isOpen = false, onUpdateModelValue, onOpen, className, ...attributes } = props
  const { t } = useI18n()
  const [selectedCountry, setSelectedCountry] = useState(modelValue || COUNTRIES[0])
  const previousModelValue = useRef(modelValue)

  useEffect(() => {
    if (Object.is(previousModelValue.current, modelValue)) return
    previousModelValue.current = modelValue
    setSelectedCountry((country) => modelValue || country)
  }, [modelValue])

  function chooseCountry(country: CountryOption) {
    setSelectedCountry(country)
    onUpdateModelValue?.(country)
    onOpen?.(null)
  }

  function toggleDropdown(event: MouseEvent<HTMLDivElement>) {
    event.stopPropagation()
    onOpen?.('country')
  }

  return (
    <div className={classNames('flex flex-col w-full country-selector-wrapper', className)} {...attributes}>
      <label className="text-[14px] font-[500] text-[#4B5563] dark:text-[#6F6F6F]">
        {`${t('bookDemo.country')} `}
        <span className="text-red-500">*</span>
      </label>

      <div className="relative w-full">
        <div
          className={classNames(
            'w-full p-2 rounded-[8px] border-gray-300 bg-white dark:bg-[#323232]',
            'border-[0.1px] dark:border-[#FAFAFA]/25',
            'focus:ring-1 focus:ring-[#2AB857] cursor-pointer flex justify-between items-center',
          )}
          onClick={toggleDropdown}
        >
          <span>{selectedCountry?.name || t('bookDemo.selectCountry')}</span>
          {selectedCountry ? (
            <img src={selectedCountry.flag} alt={selectedCountry.code} className="w-8 h-auto rounded border" />
          ) : null}
        </div>

        <Transition name="fade" classes={styles}>
          {isOpen ? (
            <ul
              key="country-options"
              className="absolute w-full max-h-40 overflow-auto mt-2 bg-white shadow-md rounded-md z-20"
            >
              {COUNTRIES.map((country) => (
                <li
                  key={country.code}
                  onClick={() => chooseCountry(country)}
                  className="flex justify-between px-3 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  <span>{country.name}</span>
                  <img src={country.flag} className="w-6 h-4 rounded" />
                </li>
              ))}
            </ul>
          ) : null}
        </Transition>
      </div>

      <input type="hidden" name="country" value={selectedCountry?.code} />
    </div>
  )
}
