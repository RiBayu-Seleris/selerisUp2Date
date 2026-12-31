import { useEffect, useLayoutEffect, useRef } from 'react'
import type { TranslateFunction } from '@/i18n'
import { CYC, KF_NARROW, KF_WIDE, clampUnit, out3, sampleCamera } from './camera'
import { BW, OXN, STAGES, orWire, outputs, px, wires } from './scene'
import { createVitalPicker } from './vitals'
import type { Vital } from './vitals'

const CLASSES = [
  ['st-detect', 0.35, 13.4],
  ['st-req', 0.7, 3.2],
  ['st-sig', 3.8, 13.4],
  ['st-ai', 4.9, 13.4],
  ['st-pred', 5.9, 13.4],
  ['st-res', 8.9, 13.4],
  ['st-out', 12.8, 13.6],
] as const
const SOFT = new Set(['st-req', 'st-out'])
const TONES = { good: 'tone-good', fair: 'tone-fair', poor: 'tone-poor' } as const

interface LayersElements {
  root: HTMLDivElement
  stack: HTMLDivElement
  score: HTMLElement | null
  arc: SVGCircleElement | null
  confidence: HTMLSpanElement | null
  level: HTMLElement | null
  ppg: HTMLSpanElement | null
  wireEls: (HTMLDivElement | null)[]
  labelEls: (HTMLSpanElement | null)[]
  valueEls: (HTMLElement | null)[]
  stageEls: (HTMLSpanElement | null)[]
  barEls: (HTMLElement | null)[]
}

function mountAiLayers(elements: LayersElements, t: TranslateFunction) {
  const { root, stack, score, arc, confidence, level, ppg, wireEls, labelEls, valueEls, stageEls, barEls } = elements
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const pickSample = createVitalPicker()
  const wireStarts = wires.map((wire) => wire.a)
  const camera = { ...KF_WIDE[0] }
  let T = reduce ? 9.8 : 0
  let W = 0
  let K = 1
  let narrow = false
  let lastG = -1
  let lastStage = ''
  let lastScore = ''
  let lastCycle = 0
  let vital: Vital
  const lastValue: string[] = []

  function valueText(output: (typeof outputs)[number], progress: number) {
    const value = { hrv: vital.hrv, pulse: vital.hr, resp: vital.rr, stress: undefined }[output.key]
    return value == null
      ? t(`home.aiLayers.stressLevels.${vital.stress}`)
      : `${Math.round(value * progress)} ${t(`home.aiLayers.units.${output.key}`)}`
  }

  function writeTexts() {
    if (confidence) confidence.textContent = vital.conf
    if (level) level.textContent = t(`home.aiLayers.levels.${vital.level}`)
  }

  function measure() {
    outputs.forEach((output, index) => {
      const label = labelEls[index]
      const value = valueEls[index]
      if (!label || !value) return
      const previous = value.textContent
      value.textContent = valueText(output, 1)
      wireStarts[orWire[index]] = [OXN + 12 + label.offsetWidth + 8, output.y, -3]
      value.textContent = previous
    })
    lastG = -1
  }

  function applySample(sample: Vital) {
    vital = sample
    for (const tone of Object.values(TONES))
      root.classList.toggle(tone, tone === TONES[sample.level as keyof typeof TONES])
    ppg?.style.setProperty('--sp', `${(180 / sample.hr).toFixed(2)}s`)
    writeTexts()
    lastValue.length = 0
    lastScore = ''
    measure()
  }

  function layoutWires(g: number) {
    if (Math.abs(g - lastG) < 0.05) return
    lastG = g
    wires.forEach((wire, index) => {
      const element = wireEls[index]
      if (!element) return
      const [xa, ya, za] = wireStarts[index]
      const [xb, yb, zb] = wire.b
      const dy = yb - ya
      const dz = (zb - za) * g
      const length = Math.max(1, Math.hypot(dy, dz))
      const phi = (Math.atan2(dz, dy) * 180) / Math.PI
      element.style.left = px(-BW / 2)
      element.style.top = px(ya)
      element.style.width = px(BW)
      element.style.height = px(length)
      element.style.transform = `translateZ(${(za * g).toFixed(1)}px) rotateX(${phi.toFixed(2)}deg)`
      const ua = xa + BW / 2
      const ub = xb + BW / 2
      const firstControl = `${(ua + wire.bend).toFixed(1)} ${(length * 0.32).toFixed(1)}`
      const secondControl = `${(ub - wire.bend * 0.7).toFixed(1)} ${(length * 0.7).toFixed(1)}`
      const d = `M${ua.toFixed(1)} 0C${firstControl} ${secondControl} ${ub.toFixed(1)} ${length.toFixed(1)}`
      const svg = element.firstElementChild!
      svg.setAttribute('viewBox', `0 0 ${BW} ${length.toFixed(1)}`)
      for (const path of svg.children) path.setAttribute('d', d)
    })
  }

  function sync(tau: number, hardAll: boolean) {
    const next = CLASSES.map(([name, begin, end]) => [name, tau >= begin && tau < end] as const)
    const hard = hardAll || next.some(([name, enabled]) => !enabled && !SOFT.has(name) && root.classList.contains(name))
    if (hard) root.classList.add('fl-reset')
    for (const [name, enabled] of next) root.classList.toggle(name, enabled && !(hardAll && name === 'st-out'))
    if (hard) {
      void root.offsetWidth
      root.classList.remove('fl-reset')
    }
  }

  function resize() {
    W = root.clientWidth
    const H = root.clientHeight
    narrow = W < 500
    K = narrow ? Math.min(W / 340, H / 383) : Math.min(W / 600, H / 500)
    root.classList.toggle('fl-narrow', narrow)
  }

  function frame(dt: number) {
    if (!W) resize()
    if (!W) return
    if (!reduce) T += dt
    const cycle = Math.floor(T / CYC)
    if (cycle !== lastCycle) {
      lastCycle = cycle
      applySample(pickSample(false))
    }
    const tau = T % CYC
    const c = sampleCamera(camera, narrow ? KF_NARROW : KF_WIDE, tau)
    const sk = c.s * K
    const translate = `translate3d(${(-c.cx * sk).toFixed(1)}px,${(-c.cy * sk).toFixed(1)}px,0)`
    const rotate = `rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg)`
    stack.style.transform = `${translate} scale(${sk.toFixed(4)}) perspective(1700px) ${rotate}`
    stack.style.setProperty('--g', `${c.g.toFixed(2)}px`)
    layoutWires(c.g)
    sync(tau, false)
    outputs.forEach((output, index) => {
      const text = valueText(output, out3(clampUnit((tau - (6.25 + index * 0.15)) / 0.9)))
      const value = valueEls[index]
      if (text !== lastValue[index] && value) {
        lastValue[index] = text
        value.textContent = text
      }
    })
    const sp = out3(clampUnit((tau - 9.25) / 1.3))
    const scoreText = String(Math.round(vital.score * sp))
    arc?.setAttribute('stroke-dashoffset', (100 - vital.score * sp).toFixed(2))
    if (scoreText !== lastScore && score) {
      lastScore = scoreText
      score.textContent = scoreText
    }
    const stage = tau < 4.9 ? 'scan' : tau < 8.9 ? 'ai' : tau < 13.4 ? 'result' : ''
    if (stage !== lastStage) {
      lastStage = stage
      stageEls.forEach((element, index) => element?.classList.toggle('on', STAGES[index] === stage))
    }
    const f = tau < 13.4 ? [clampUnit(tau / 4.9), clampUnit((tau - 4.9) / 4), clampUnit((tau - 8.9) / 3.9)] : [0, 0, 0]
    barEls.forEach((element, index) => element?.style.setProperty('--f', f[index].toFixed(3)))
  }

  let raf = 0
  let last = 0
  let inView = false
  function loop(now: number) {
    raf = requestAnimationFrame(loop)
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
    last = now
    frame(dt)
  }
  function start() {
    if (raf || reduce || !inView || document.hidden) return
    last = 0
    raf = requestAnimationFrame(loop)
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }
  const onVisibility = () => (document.hidden ? stop() : start())

  resize()
  applySample(pickSample(true))
  frame(0)

  const io = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting
      if (inView) start()
      else stop()
    },
    { rootMargin: '80px 0px' },
  )
  io.observe(root)
  const ro = new ResizeObserver(() => {
    resize()
    lastG = -1
    frame(0)
  })
  ro.observe(root)
  document.addEventListener('visibilitychange', onVisibility)

  return {
    setTranslate(translate: TranslateFunction) {
      t = translate
      writeTexts()
      lastValue.length = 0
      lastScore = ''
      measure()
      frame(0)
    },
    destroy() {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      root.classList.remove('fl-narrow', ...Object.values(TONES), ...CLASSES.map(([name]) => name))
      stack.style.removeProperty('transform')
      stack.style.removeProperty('--g')
      ppg?.style.removeProperty('--sp')
      arc?.setAttribute('stroke-dashoffset', '100')
      for (const element of [score, confidence, level, ...valueEls]) if (element) element.textContent = ''
      for (const element of stageEls) element?.classList.remove('on')
      for (const element of barEls) element?.style.removeProperty('--f')
      for (const wire of wireEls) {
        if (!wire) continue
        for (const property of ['left', 'top', 'width', 'height', 'transform']) wire.style.removeProperty(property)
        const svg = wire.firstElementChild!
        svg.removeAttribute('viewBox')
        for (const path of svg.children) path.removeAttribute('d')
      }
    },
  }
}

export function useAiLayersAnimation(t: TranslateFunction) {
  const root = useRef<HTMLDivElement>(null)
  const stack = useRef<HTMLDivElement>(null)
  const score = useRef<HTMLElement>(null)
  const arc = useRef<SVGCircleElement>(null)
  const confidence = useRef<HTMLSpanElement>(null)
  const level = useRef<HTMLElement>(null)
  const ppg = useRef<HTMLSpanElement>(null)
  const wireEls = useRef<(HTMLDivElement | null)[]>([])
  const labelEls = useRef<(HTMLSpanElement | null)[]>([])
  const valueEls = useRef<(HTMLElement | null)[]>([])
  const stageEls = useRef<(HTMLSpanElement | null)[]>([])
  const barEls = useRef<(HTMLElement | null)[]>([])
  const translate = useRef(t)
  const animation = useRef<ReturnType<typeof mountAiLayers> | null>(null)

  useLayoutEffect(() => {
    translate.current = t
    animation.current?.setTranslate(t)
  }, [t])

  useEffect(() => {
    if (!root.current || !stack.current) return
    const controller = mountAiLayers(
      {
        root: root.current,
        stack: stack.current,
        score: score.current,
        arc: arc.current,
        confidence: confidence.current,
        level: level.current,
        ppg: ppg.current,
        wireEls: [...wireEls.current],
        labelEls: [...labelEls.current],
        valueEls: [...valueEls.current],
        stageEls: [...stageEls.current],
        barEls: [...barEls.current],
      },
      translate.current,
    )
    animation.current = controller
    return () => {
      animation.current = null
      controller.destroy()
    }
  }, [])

  return { root, stack, score, arc, confidence, level, ppg, wireEls, labelEls, valueEls, stageEls, barEls }
}
