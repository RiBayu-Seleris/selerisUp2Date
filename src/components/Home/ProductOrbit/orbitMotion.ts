import { HOLD_MS, ITEM_COUNT, STEP_SECONDS, TAU, easeInOut } from './orbitMath'

interface Tween {
  from: number
  to: number
  start: number
  duration: number
}

interface Drag {
  id: number
  x: number
  from: number
  moved: boolean
  lastX: number
  lastT: number
  v: number
}

interface PointerSample {
  pointerId: number
  clientX: number
  timeStamp: number
}

export interface OrbitMotion {
  position: number
  speed: number
  tween: Tween | null
  holdUntil: number
  linkHover: boolean
  focused: boolean
  drag: Drag | null
  suppressClick: boolean
  reduceMotion: boolean
}

const DRAG_THRESHOLD_PX = 6
const MIN_PIXELS_PER_ITEM = 120
const FALLBACK_PIXELS_PER_ITEM = 300
const FLICK_TIMEOUT_MS = 120
const MAX_FLICK_ITEMS = 1.5
const FLICK_STRENGTH = 0.22

export function createOrbitMotion(): OrbitMotion {
  return {
    position: 0,
    speed: 0,
    tween: null,
    holdUntil: 0,
    linkHover: false,
    focused: false,
    drag: null,
    suppressClick: false,
    reduceMotion: false,
  }
}

export function advanceMotion(motion: OrbitMotion, now: number, dt: number) {
  const { tween } = motion
  if (tween) {
    const progress = tween.duration ? Math.min(1, Math.max(0, (now - tween.start) / tween.duration)) : 1
    motion.position = tween.from + (tween.to - tween.from) * easeInOut(progress)
    if (progress >= 1) {
      motion.position = tween.to
      motion.tween = null
      motion.speed = 0
      motion.holdUntil = now + HOLD_MS
    }
    return
  }
  if (motion.drag?.moved) return
  const isPaused = motion.reduceMotion || motion.linkHover || motion.focused || now < motion.holdUntil
  const targetSpeed = isPaused ? 0 : 1 / STEP_SECONDS
  const rate = targetSpeed > motion.speed ? 1.5 : 5
  motion.speed += (targetSpeed - motion.speed) * Math.min(1, dt * rate)
  motion.position += motion.speed * dt
}

export function startTween(motion: OrbitMotion, target: number, now: number) {
  const duration = motion.reduceMotion ? 0 : Math.min(1300, 520 + Math.abs(target - motion.position) * 260)
  motion.tween = { from: motion.position, to: target, start: now, duration }
}

export function baseIndex(motion: OrbitMotion) {
  return motion.tween ? motion.tween.to : Math.round(motion.position)
}

export function nearestTarget(motion: OrbitMotion, index: number) {
  const base = baseIndex(motion)
  let difference = (((index - base) % ITEM_COUNT) + ITEM_COUNT) % ITEM_COUNT
  if (difference > ITEM_COUNT / 2) difference -= ITEM_COUNT
  return base + difference
}

export function beginDrag(motion: OrbitMotion, sample: PointerSample) {
  motion.drag = {
    id: sample.pointerId,
    x: sample.clientX,
    from: motion.position,
    moved: false,
    lastX: sample.clientX,
    lastT: sample.timeStamp,
    v: 0,
  }
}

export function moveDrag(motion: OrbitMotion, sample: PointerSample, radiusX: number | undefined) {
  const { drag } = motion
  if (!drag || sample.pointerId !== drag.id) return false
  if (!drag.moved) {
    if (Math.abs(sample.clientX - drag.x) < DRAG_THRESHOLD_PX) return false
    drag.moved = true
    drag.from = motion.position
    drag.x = sample.clientX
    drag.lastX = sample.clientX
    drag.lastT = sample.timeStamp
    motion.tween = null
    motion.speed = 0
    return true
  }
  const pixelsPerItem = Math.max(
    MIN_PIXELS_PER_ITEM,
    radiusX ? radiusX * (TAU / ITEM_COUNT) * 0.9 : FALLBACK_PIXELS_PER_ITEM,
  )
  motion.position = drag.from - (sample.clientX - drag.x) / pixelsPerItem
  const elapsed = sample.timeStamp - drag.lastT
  if (elapsed > 0) {
    const velocity = (((drag.lastX - sample.clientX) / pixelsPerItem) * 1000) / elapsed
    drag.v = 0.8 * velocity + 0.2 * drag.v
  }
  drag.lastX = sample.clientX
  drag.lastT = sample.timeStamp
  return false
}

export function finishDrag(motion: OrbitMotion, sample: PointerSample) {
  const { drag } = motion
  if (!drag || sample.pointerId !== drag.id) return null
  const velocity = sample.timeStamp - drag.lastT > FLICK_TIMEOUT_MS ? 0 : drag.v
  motion.drag = null
  if (!drag.moved) return null
  motion.suppressClick = true
  const flick = Math.max(-MAX_FLICK_ITEMS, Math.min(MAX_FLICK_ITEMS, velocity * FLICK_STRENGTH))
  return Math.round(motion.position + flick)
}
