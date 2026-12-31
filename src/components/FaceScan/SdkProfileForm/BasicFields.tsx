import type { ComponentPropsWithRef } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import SdkSelect from '@/components/FaceScan/SdkSelect'
import SdkFieldError from '@/components/FaceScan/SdkFieldError'
import type { ProfileValues, ProfileFieldMessages } from './profileValidation'
import styles from '../SdkProfileForm.module.css'

interface NumericField {
  kunci: 'age' | 'heightCm' | 'weightKg'
  jenis: 'angka'
  label: string
  satuan: string
  contoh: string
  langkah: string
  modeKetik: 'numeric' | 'decimal'
}

interface ChoiceField {
  kunci: 'sex'
  jenis: 'pilihan'
  label: string
}

export interface BasicFieldsProps extends Omit<ComponentPropsWithRef<'fieldset'>, 'form'>, ProfileFieldMessages {
  form: ProfileValues
  onUpdateNumber: (key: NumericField['kunci'], value: string) => void
  onUpdateSex: (value: string | number) => void
}

const KELAS_KOLOM = classNames(
  'w-full h-12 pl-4 pr-14 rounded-xl border bg-white dark:bg-[#27272A] text-[15px] text-black dark:text-white',
  'outline-none transition-colors duration-200 placeholder:text-[#9CA3AF] dark:placeholder:text-[#71717A]',
  'focus-visible:ring-2 focus-visible:ring-[#2E97DF]/50',
)
const TEPI_BIASA = 'border-[#D1D5DB] dark:border-[#3F3F46] hover:border-[#2E97DF]/60 focus:border-[#2E97DF]'
const TEPI_SALAH = 'border-red-400 dark:border-red-500/70'

export default function BasicFields(props: BasicFieldsProps) {
  const { form, onUpdateNumber, onUpdateSex, tandaGalat, salah, pesanGalat, className, ...attributes } = props
  const { t } = useI18n()
  const kolomDasar: (NumericField | ChoiceField)[] = [
    {
      kunci: 'age',
      jenis: 'angka',
      label: t('scanSdk.age'),
      satuan: t('scanSdk.ageUnit'),
      contoh: t('scanSdk.agePlaceholder'),
      langkah: '1',
      modeKetik: 'numeric',
    },
    { kunci: 'sex', jenis: 'pilihan', label: t('scanSdk.sex') },
    {
      kunci: 'heightCm',
      jenis: 'angka',
      label: t('scanSdk.height'),
      satuan: t('scanSdk.heightUnit'),
      contoh: t('scanSdk.heightPlaceholder'),
      langkah: '0.1',
      modeKetik: 'decimal',
    },
    {
      kunci: 'weightKg',
      jenis: 'angka',
      label: t('scanSdk.weight'),
      satuan: t('scanSdk.weightUnit'),
      contoh: t('scanSdk.weightPlaceholder'),
      langkah: '0.1',
      modeKetik: 'decimal',
    },
  ]
  return (
    <fieldset className={classNames(styles.basicFields, 'flex flex-col gap-4', className)} {...attributes}>
      <legend className="flex items-center gap-2 mb-1">
        <span className="w-7 h-7 rounded-lg bg-[#2E97DF]/10 text-[#2E97DF] flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M20 21v-1a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v1" />
          </svg>
        </span>
        <span className="text-[15px] font-semibold text-[#374151] dark:text-white">{t('scanSdk.groupBasic')}</span>
      </legend>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {kolomDasar.map((kolom) => (
          <div key={kolom.kunci} className="flex flex-col gap-2">
            <label htmlFor={`sdk-${kolom.kunci}`} className="text-[14px] font-medium text-[#374151] dark:text-white">
              {kolom.label}
            </label>
            {kolom.jenis === 'pilihan' ? (
              <SdkSelect
                id={`sdk-${kolom.kunci}`}
                modelValue={form.sex}
                onUpdateModelValue={onUpdateSex}
                options={[
                  { value: 'Male', label: t('scanSdk.male') },
                  { value: 'Female', label: t('scanSdk.female') },
                ]}
                placeholder={t('scanSdk.sexPlaceholder')}
                invalid={salah('sex')}
              />
            ) : (
              <span className="relative block">
                <input
                  id={`sdk-${kolom.kunci}`}
                  value={form[kolom.kunci]}
                  onChange={(event) => onUpdateNumber(kolom.kunci, event.currentTarget.value)}
                  type="number"
                  step={kolom.langkah}
                  inputMode={kolom.modeKetik}
                  placeholder={kolom.contoh}
                  data-galat={tandaGalat(kolom.kunci)}
                  aria-invalid={salah(kolom.kunci)}
                  className={classNames([KELAS_KOLOM, salah(kolom.kunci) ? TEPI_SALAH : TEPI_BIASA])}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] text-[#9CA3AF] pointer-events-none">
                  {kolom.satuan}
                </span>
              </span>
            )}
            <SdkFieldError pesan={pesanGalat(kolom.kunci)} />
          </div>
        ))}
      </div>
    </fieldset>
  )
}
