import { useEffect, useEffectEvent, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

const SPACE_QUERY = '(min-width: 768px) and (min-height: 800px)'
const LARGE_QUERY = '(min-width: 1024px)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const AUTO_ROTATE_MS = 2600
const LINE_TAIL = 0.15
const HEIGHT_TOLERANCE_PX = 2

interface StepMode {
  pinAktif: boolean
  lebarLg: boolean
}

function readMode(): StepMode {
  const hasSpace = window.matchMedia(SPACE_QUERY).matches
  const reducesMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches
  return { pinAktif: hasSpace && !reducesMotion, lebarLg: window.matchMedia(LARGE_QUERY).matches }
}

function lineProgress(pinAktif: boolean, kemajuan: number, patokan: number[], indeksOtomatis: number) {
  if (pinAktif) return Math.min(1, kemajuan / (1 - LINE_TAIL))
  if (!patokan.length) return 0
  return patokan[Math.min(indeksOtomatis, patokan.length - 1)]
}

function activeIndex(
  pinAktif: boolean,
  progress: number,
  patokan: number[],
  indeksOtomatis: number,
  stepCount: number,
) {
  if (!pinAktif) return indeksOtomatis
  if (patokan.length !== stepCount) return Math.min(stepCount - 1, Math.floor(progress * stepCount))
  let index = 0
  while (index < patokan.length - 1 && progress >= patokan[index + 1]) index++
  return index
}

export function useStepProgress(stepCount: number) {
  const pembungkusRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const kolomKiriRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState(readMode)
  const [kemajuan, setKemajuan] = useState(0)
  const [tinggiKiri, setTinggiKiri] = useState(0)
  const [patokan, setPatokan] = useState<number[]>([])
  const [indeksOtomatis, setIndeksOtomatis] = useState(0)
  const { pinAktif, lebarLg } = mode

  const hitungKemajuan = useEffectEvent(() => {
    const pembungkus = pembungkusRef.current
    const panel = panelRef.current
    if (!pinAktif || !pembungkus || !panel) return
    const jarak = pembungkus.offsetHeight - panel.offsetHeight
    if (jarak <= 0) {
      setKemajuan(0)
      return
    }
    const terlewat = -pembungkus.getBoundingClientRect().top
    setKemajuan(Math.min(1, Math.max(0, terlewat / jarak)))
  })

  useEffect(() => {
    const queries = [SPACE_QUERY, LARGE_QUERY, REDUCED_MOTION_QUERY].map((query) => window.matchMedia(query))
    const updateMode = () => setMode(readMode())
    queries.forEach((query) => query.addEventListener('change', updateMode))
    return () => queries.forEach((query) => query.removeEventListener('change', updateMode))
  }, [])

  useEffect(() => {
    const frameId = requestAnimationFrame(() => hitungKemajuan())
    if (mode.pinAktif) return () => cancelAnimationFrame(frameId)
    const intervalId = window.setInterval(() => {
      setIndeksOtomatis((current) => (current + 1) % stepCount)
    }, AUTO_ROTATE_MS)
    return () => {
      cancelAnimationFrame(frameId)
      window.clearInterval(intervalId)
    }
  }, [mode, stepCount])

  useEffect(() => {
    let frameId: number | null = null
    const handleScroll = () => {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        hitungKemajuan()
        frameId = null
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  useEffect(() => {
    const element = kolomKiriRef.current
    if (typeof ResizeObserver === 'undefined' || !element) return
    const observer = new ResizeObserver(() => {
      const height = Math.round(element.offsetHeight)
      setTinggiKiri((current) => (Math.abs(height - current) > HEIGHT_TOLERANCE_PX ? height : current))
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const progresGaris = lineProgress(pinAktif, kemajuan, patokan, indeksOtomatis)
  const indeksAktif = activeIndex(pinAktif, progresGaris, patokan, indeksOtomatis, stepCount)
  const gayaGrafik: CSSProperties | undefined =
    pinAktif && lebarLg && tinggiKiri ? { height: `${tinggiKiri}px` } : undefined

  return {
    pembungkusRef,
    panelRef,
    kolomKiriRef,
    pinAktif,
    lebarLg,
    progresGaris,
    indeksAktif,
    gayaGrafik,
    terimaPatokan: setPatokan,
  }
}
