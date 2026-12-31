import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { ComponentPropsWithRef, KeyboardEvent } from 'react'
import Transition from '@/components/motion/Transition'
import { classNames } from '@/utils/classNames'
import styles from './SdkSelect.module.css'

type SelectValue = string | number

interface SelectOption {
  value: SelectValue
  label: string
}

export interface SdkSelectProps extends Omit<ComponentPropsWithRef<'div'>, 'id'> {
  modelValue?: SelectValue | null
  options: SelectOption[]
  placeholder?: string
  invalid?: boolean
  id?: string | null
  onUpdateModelValue?: (value: SelectValue) => void
}

export default function SdkSelect(props: SdkSelectProps) {
  const {
    modelValue = null,
    options,
    placeholder = '',
    invalid = false,
    id = null,
    onUpdateModelValue,
    className,
    ref,
    ...attributes
  } = props
  const [terbuka, setTerbuka] = useState(false)
  const [sorot, setSorot] = useState(-1)
  const akar = useRef<HTMLDivElement>(null)
  const tombol = useRef<HTMLButtonElement>(null)
  const [idDaftar] = useState(() => `sdk-select-${Math.random().toString(36).slice(2, 8)}`)
  const idBaris = (index: number) => `${idDaftar}-${index}`

  useImperativeHandle(ref, () => akar.current!, [])

  const terpilih = options.find((option) => option.value === modelValue) || null

  useEffect(() => {
    if (!terbuka) return
    const tanganiKlikLuar = (event: PointerEvent) => {
      if (!akar.current?.contains(event.target as Node)) setTerbuka(false)
    }
    document.addEventListener('pointerdown', tanganiKlikLuar, true)
    return () => document.removeEventListener('pointerdown', tanganiKlikLuar, true)
  }, [terbuka])

  const buka = () => {
    if (terbuka) return
    setTerbuka(true)
    const index = options.findIndex((option) => option.value === modelValue)
    setSorot(index < 0 ? 0 : index)
  }

  const tutup = () => setTerbuka(false)

  const pilih = (index: number) => {
    const option = options[index]
    if (!option) return
    onUpdateModelValue?.(option.value)
    tutup()
    tombol.current?.focus()
  }

  const tanganiPapanKetik = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key } = event

    if (key === 'Escape') {
      tutup()
      return
    }

    if (!terbuka) {
      if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter' || key === ' ') {
        event.preventDefault()
        buka()
      }
      return
    }

    const jumlah = options.length
    if (key === 'ArrowDown') {
      event.preventDefault()
      setSorot((current) => (current + 1) % jumlah)
    } else if (key === 'ArrowUp') {
      event.preventDefault()
      setSorot((current) => (current - 1 + jumlah) % jumlah)
    } else if (key === 'Home') {
      event.preventDefault()
      setSorot(0)
    } else if (key === 'End') {
      event.preventDefault()
      setSorot(jumlah - 1)
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault()
      pilih(sorot)
    } else if (key === 'Tab') {
      tutup()
    }
  }

  return (
    <div ref={akar} className={classNames('relative', className)} {...attributes}>
      <button
        id={id ?? undefined}
        ref={tombol}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={terbuka}
        aria-controls={idDaftar}
        aria-activedescendant={terbuka && sorot >= 0 ? idBaris(sorot) : undefined}
        aria-invalid={invalid}
        data-galat={invalid ? 'true' : null}
        className={classNames(
          'w-full h-12 pl-4 pr-11 rounded-xl border bg-white dark:bg-[#27272A] text-left outline-none',
          'transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#2E97DF]/50',
          [
            invalid
              ? 'border-red-400 dark:border-red-500/70'
              : 'border-[#D1D5DB] dark:border-[#3F3F46] hover:border-[#2E97DF]/60',
            terbuka ? 'border-[#2E97DF]' : '',
          ],
        )}
        onClick={() => (terbuka ? tutup() : buka())}
        onKeyDown={tanganiPapanKetik}
      >
        <span
          className={classNames(
            'block truncate text-[15px]',
            terpilih ? 'text-black dark:text-white' : 'text-[#9CA3AF] dark:text-[#71717A]',
          )}
        >
          {terpilih ? terpilih.label : placeholder}
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={classNames(
            'absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] transition-transform',
            'duration-200',
            terbuka ? 'rotate-180' : '',
          )}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <Transition name="turun" classes={styles}>
        {terbuka ? (
          <ul
            id={idDaftar}
            role="listbox"
            className={classNames(
              'absolute z-30 left-0 right-0 top-[calc(100%+6px)] py-1 rounded-xl border border-[#D1D5DB]',
              'dark:border-[#3F3F46] bg-white dark:bg-[#27272A] shadow-xl shadow-black/10 overflow-hidden',
            )}
            key="options"
          >
            {options.map((opsi, index) => (
              <li
                id={idBaris(index)}
                key={String(opsi.value)}
                role="option"
                aria-selected={opsi.value === modelValue}
                className={classNames(
                  'flex items-center justify-between gap-2 mx-1 px-3 h-10 rounded-lg cursor-pointer',
                  'text-[15px] transition-colors duration-150',
                  index === sorot
                    ? 'bg-[#2E97DF]/10 text-[#195279] dark:text-white'
                    : 'text-[#374151] dark:text-[#D4D4D4]',
                )}
                onPointerEnter={() => setSorot(index)}
                onClick={() => pilih(index)}
              >
                <span>{opsi.label}</span>
                {opsi.value === modelValue ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-[#2E97DF]"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </Transition>
    </div>
  )
}
