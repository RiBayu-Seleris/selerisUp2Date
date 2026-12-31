import type { SelerisProfile } from '@seleris/rppg-vue'
import type { TranslateFunction } from '@/i18n'

export type LifestyleKey = keyof SelerisProfile['lifestyle']

export interface ProfileValues {
  age: string
  sex: SelerisProfile['sex'] | null
  heightCm: string
  weightKg: string
  lifestyle: Record<LifestyleKey, boolean | null>
}

export type FieldErrors = Record<string, string>

export interface ProfileFieldMessages {
  tandaGalat: (key: string) => 'true' | null
  salah: (key: string) => boolean
  pesanGalat: (key: string) => string
}

export const INITIAL_PROFILE: ProfileValues = {
  age: '',
  sex: null,
  heightCm: '',
  weightKg: '',
  lifestyle: { smoking: null, alcohol: null, motorcycle: null },
}

function keAngka(teks: string | number | null) {
  const bersih = (typeof teks === 'string' ? teks : String(teks ?? '')).trim().replace(',', '.')
  if (bersih === '') return null
  const angka = Number(bersih)
  return Number.isFinite(angka) ? angka : null
}

export function bentukProfil(form: ProfileValues) {
  return {
    age: keAngka(form.age),
    sex: form.sex,
    heightCm: keAngka(form.heightCm),
    weightKg: keAngka(form.weightKg),
    lifestyle: {
      smoking: form.lifestyle.smoking,
      alcohol: form.lifestyle.alcohol,
      motorcycle: form.lifestyle.motorcycle,
    },
  }
}

export function periksaTampilan(form: ProfileValues, setuju: boolean, t: TranslateFunction): FieldErrors {
  const galat: FieldErrors = {}
  const usia = keAngka(form.age)
  if (usia === null || !Number.isInteger(usia) || usia < 17 || usia > 100) galat.age = t('scanSdk.errAge')

  if (form.sex !== 'Male' && form.sex !== 'Female') galat.sex = t('scanSdk.errSex')

  const tinggi = keAngka(form.heightCm)
  if (tinggi === null || tinggi < 100 || tinggi > 250) galat.heightCm = t('scanSdk.errHeight')

  const berat = keAngka(form.weightKg)
  if (berat === null || berat < 20 || berat > 400) galat.weightKg = t('scanSdk.errWeight')

  if (form.lifestyle.smoking === null) galat.smoking = t('scanSdk.errSmoking')
  if (form.lifestyle.alcohol === null) galat.alcohol = t('scanSdk.errAlcohol')
  if (form.lifestyle.motorcycle === null) galat.motorcycle = t('scanSdk.errMotorcycle')
  if (!setuju) galat.consent = t('scanSdk.errConsent')

  return galat
}
