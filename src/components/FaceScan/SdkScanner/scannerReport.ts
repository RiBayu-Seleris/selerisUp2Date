import type { MotionTelemetry, ProcessingTelemetry, ScannerErrorEvent } from '@seleris/rppg-vue'
import type { RateSample } from '@/components/FaceScan/SdkFpsMonitor'
import type { CameraCheckResult } from '@/composables/useCekKamera'
import type { Locale, TranslateFunction } from '@/i18n'

export const VERSI_SDK = '0.1.0-dev.5'
export const assetBaseUrl = `${import.meta.env.BASE_URL}vendor/seleris-rppg/${VERSI_SDK}/`

export function teksSDK(value: unknown, locale: Locale): string {
  if (!value) return ''
  if (typeof value === 'string') return value
  if (typeof value !== 'object') return String(value)
  const text = value as Partial<Record<'selected' | Locale, string>>
  return text.selected || text[locale] || text.id || text.en || ''
}

const SARAN_GERAK: Record<string, string> = {
  persistent_lip_activity: 'scanSdk.helpMotionLip',
  pose_change: 'scanSdk.helpMotionPose',
  scale_change: 'scanSdk.helpMotionScale',
}

export function getErrorHelp(error: ScannerErrorEvent | null, ambangHz: number, t: TranslateFunction): string {
  const kode = error?.code
  if (kode === 'CAMERA_PERMISSION_DENIED') return t('scanSdk.helpPermission')
  if (kode === 'CAMERA_CONFIG_FAILED' || kode === 'CAMERA_STREAM_ENDED') return t('scanSdk.helpCameraBusy')
  if (kode === 'CAMERA_CADENCE_UNSUPPORTED') {
    const details = error?.details as { minimumRateHz?: number } | undefined
    return t('scanSdk.helpCameraCadence', { hz: details?.minimumRateHz ?? ambangHz })
  }
  if (typeof kode === 'string' && kode.startsWith('PREFLIGHT_')) {
    return kode.includes('CADENCE') ? t('scanSdk.helpPreflight') : t('scanSdk.helpPreflightAccepted')
  }
  if (kode === 'MEASUREMENT_MOTION_REJECTED') {
    const details = error?.details as { motion_reason?: string; motion_trigger_counts?: Record<string, number> } | null
    const dominan =
      details?.motion_reason ||
      Object.entries(details?.motion_trigger_counts || {}).sort((first, second) => second[1] - first[1])[0]?.[0]
    return t((dominan && SARAN_GERAK[dominan]) || 'scanSdk.helpMotion')
  }
  return ''
}

function ringkasCek(check: CameraCheckResult | null) {
  if (!check) return 'belum dijalankan'
  if (check.status === 'galat') return `gagal (${check.kode})`
  const laju = [
    check.fpsKamera === null ? null : `setelan ${check.fpsKamera} Hz`,
    check.fpsDiukur === null ? null : `terukur ${check.fpsDiukur.toFixed(1)} Hz`,
  ]
    .filter(Boolean)
    .join(', ')
  const ukuran = check.lebar && check.tinggi ? `${check.lebar}x${check.tinggi}` : 'ukuran ?'
  return `${ukuran}, ${laju || 'laju ?'}, cahaya ${check.cahaya}`
}

function ringkasProses(processing: ProcessingTelemetry | null) {
  if (!processing) return 'tidak dilaporkan'
  const angka = (value: number | null) => (typeof value === 'number' ? `${value.toFixed(1)}ms` : '-')
  const bagian = Object.entries(processing)
    .map(([name, value]) => {
      if (!value || typeof value !== 'object') return null
      return `${name} p50 ${angka(value.p50)} / p95 ${angka(value.p95)}`
    })
    .filter(Boolean)
  return bagian.length ? bagian.join(' | ') : 'tidak dilaporkan'
}

function angkaGerak(nilai: number | null, digit = 4) {
  return typeof nilai === 'number' ? nilai.toFixed(digit) : '-'
}

function barisGerak(motion: MotionTelemetry) {
  return [
    `  ${motion.detectorState}`,
    `reason=${motion.reason || '-'}`,
    `center=${angkaGerak(motion.centerDeltaRatio)}`,
    `scale=${angkaGerak(motion.scaleDeltaRatio)}`,
    `pose=${angkaGerak(motion.poseDeltaDegrees, 2)}deg`,
    `jitter=${angkaGerak(motion.boxJitterRatio)}`,
    `lipScore=${angkaGerak(motion.lipVisualScore)}`,
    `lipFrac=${angkaGerak(motion.lipActiveFraction, 3)}`,
    `rejRatio=${angkaGerak(motion.motionRejectionRatio, 3)}`,
    `gap=${angkaGerak(motion.activeGapSeconds, 2)}s`,
    `triggers=${JSON.stringify(motion.triggerCounts || {})}`,
  ].join(' ')
}

function ringkas(daftar: number[]) {
  if (!daftar.length) return 'tidak ada data'
  const average = daftar.reduce((total, value) => total + value, 0) / daftar.length
  return `min ${Math.min(...daftar).toFixed(1)} / rata-rata ${average.toFixed(1)} / maks ${Math.max(...daftar).toFixed(1)} Hz`
}

interface ScannerReport {
  samples: RateSample[]
  versiRuntime: string | null
  labelKamera: string
  cekKamera: CameraCheckResult | null
  bahasa: Locale
  terisolasi: boolean | null
  modeAksesori: string | null
  lajuKamera: number | null
  ambangHz: number
  waktuProses: ProcessingTelemetry | null
  fpsHalaman: number | null
  kualitas: number | null
  tahap: string
  statusWajah: string
  statusCahaya: string
  aksesori: string | null
  galat: ScannerErrorEvent | null
  versiAlgoritmaGerak: string | null
  riwayatGerak: MotionTelemetry[]
}

export function buildScannerReport({
  samples,
  versiRuntime,
  labelKamera,
  cekKamera,
  bahasa,
  terisolasi,
  modeAksesori,
  lajuKamera,
  ambangHz,
  waktuProses,
  fpsHalaman,
  kualitas,
  tahap,
  statusWajah,
  statusCahaya,
  aksesori,
  galat,
  versiAlgoritmaGerak,
  riwayatGerak,
}: ScannerReport): string {
  const analyzer = samples.map((sample) => sample.analyzer).filter((rate) => typeof rate === 'number')
  const accepted = samples.map((sample) => sample.accepted).filter((rate) => typeof rate === 'number')
  const durasi = samples.length ? `${samples[samples.length - 1].detik.toFixed(1)} detik` : '-'
  const isIsolationActive = terisolasi ? 'aktif (banyak thread)' : 'MATI (satu thread)'

  return [
    '=== Laporan pemindaian Seleris rPPG ===',
    `Versi SDK        : ${VERSI_SDK}`,
    `Versi runtime    : ${versiRuntime || '-'}`,
    `Waktu            : ${new Date().toISOString()}`,
    `Browser          : ${navigator.userAgent}`,
    `Layar            : ${window.innerWidth}x${window.innerHeight} @ ${window.devicePixelRatio}x`,
    'Kamera           : front',
    `Perangkat kamera : ${labelKamera || '-'}`,
    `Cek pra-scan     : ${ringkasCek(cekKamera)}`,
    `Bahasa SDK       : ${bahasa}`,
    '',
    `Isolasi origin   : ${terisolasi === null ? 'tidak dilaporkan' : isIsolationActive}`,
    `Inferensi aksesori: ${modeAksesori || '-'}`,
    '',
    `Laju kamera      : ${lajuKamera === null ? '-' : lajuKamera.toFixed(1) + ' Hz'}`,
    `Laju penganalisis: ${ringkas(analyzer)}   (ambang ${ambangHz} Hz)`,
    `Laju diterima    : ${ringkas(accepted)}`,
    `Waktu per frame  : ${ringkasProses(waktuProses)}`,
    `FPS halaman ini  : ${fpsHalaman === null ? '-' : fpsHalaman.toFixed(1) + ' Hz'}`,
    `Jumlah catatan   : ${samples.length}`,
    `Durasi           : ${durasi}`,
    '',
    `SQI terakhir     : ${kualitas === null ? '-' : kualitas.toFixed(3)}`,
    `Tahap terakhir   : ${tahap || '-'}`,
    `Status wajah     : ${statusWajah || '-'}`,
    `Cahaya           : ${statusCahaya || '-'}`,
    `Aksesori         : ${aksesori || 'tidak ada'}`,
    '',
    `Kode penolakan   : ${galat?.code || '-'}`,
    `Pesan            : ${teksSDK(galat?.message, bahasa) || '-'}`,
    `Detail penolakan : ${galat?.details ? JSON.stringify(galat.details) : '-'}`,
    '',
    `Algoritma gerak  : ${versiAlgoritmaGerak || '-'}`,
    'Telemetri gerak (5 terakhir):',
    riwayatGerak.length ? riwayatGerak.map(barisGerak).join('\n') : '  tidak ada data',
  ].join('\n')
}
