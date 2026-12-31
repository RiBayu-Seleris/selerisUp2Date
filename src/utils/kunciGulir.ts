import { hentikanSmoothScroll, jalankanSmoothScroll } from '@/utils/smoothScroll'

let jumlahPengunci = 0

let paddingSemula = ''

const lebarBatangGulir = (): number => window.innerWidth - document.documentElement.clientWidth

export function kunciGulirLatar(): void {
  jumlahPengunci += 1
  if (jumlahPengunci > 1) return

  const lebar = lebarBatangGulir()
  paddingSemula = document.body.style.paddingRight
  if (lebar > 0) document.body.style.paddingRight = `${lebar}px`

  hentikanSmoothScroll()
  document.body.style.overflow = 'hidden'
}

export function bukaKunciGulirLatar(): void {
  if (jumlahPengunci === 0) return
  jumlahPengunci -= 1
  if (jumlahPengunci > 0) return

  document.body.style.overflow = ''
  document.body.style.paddingRight = paddingSemula
  jalankanSmoothScroll()
}
