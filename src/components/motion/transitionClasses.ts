import { cloneElement, createRef, useMemo } from 'react'
import type { HTMLAttributes, ReactElement, Ref, RefCallback, RefObject } from 'react'

export interface TransitionClassProps {
  name?: string
  classes?: Readonly<Record<string, string>>
  enterFromClass?: string
  enterActiveClass?: string
  enterToClass?: string
  leaveFromClass?: string
  leaveActiveClass?: string
  leaveToClass?: string
}

interface PhaseClasses {
  from: string
  active: string
  to: string
}

interface TransitionClasses {
  enter: PhaseClasses
  leave: PhaseClasses
}

export type TransitionElement = Element & ElementCSSInlineStyle
export type TransitionChildElement = ReactElement<HTMLAttributes<TransitionElement> & { ref?: Ref<TransitionElement> }>

export interface TransitionItem {
  id: number
  child: TransitionChildElement
  elementRef: RefObject<TransitionElement | null>
}

export function createTransitionItem(id: number, child: TransitionChildElement): TransitionItem {
  return { id, child, elementRef: createRef<TransitionElement>() }
}

export function isSameTransitionChild(first: TransitionChildElement, second: TransitionChildElement): boolean {
  return first.type === second.type && first.key === second.key
}

function mergeChildRef(
  elementRef: RefObject<TransitionElement | null>,
  childRef: Ref<TransitionElement> | undefined,
): RefCallback<TransitionElement> {
  return (element) => {
    if (!element) return
    elementRef.current = element
    const cleanup = typeof childRef === 'function' ? childRef(element) : undefined
    if (childRef && typeof childRef !== 'function') childRef.current = element

    return () => {
      elementRef.current = null
      queueMicrotask(() => {
        if (elementRef.current !== element) clearTransitions(element)
      })
      if (typeof cleanup === 'function') cleanup()
      else if (typeof childRef === 'function') childRef(null)
      else if (childRef) childRef.current = null
    }
  }
}

export function TransitionChild({ item }: { item: TransitionItem }) {
  const { child, elementRef } = item
  const childRef = child.props.ref
  const ref = useMemo(() => mergeChildRef(elementRef, childRef), [elementRef, childRef])
  return cloneElement(child, { ref })
}

export function resolveClassName(className: string, classes?: TransitionClassProps['classes']): string {
  const camelCaseName = className.replace(/-\w/g, (hyphenated) => hyphenated.slice(1).toUpperCase())
  return classes?.[camelCaseName] ?? className
}

export function resolveTransitionClasses({
  name = 'v',
  classes,
  enterFromClass = resolveClassName(`${name}-enter-from`, classes),
  enterActiveClass = resolveClassName(`${name}-enter-active`, classes),
  enterToClass = resolveClassName(`${name}-enter-to`, classes),
  leaveFromClass = resolveClassName(`${name}-leave-from`, classes),
  leaveActiveClass = resolveClassName(`${name}-leave-active`, classes),
  leaveToClass = resolveClassName(`${name}-leave-to`, classes),
}: TransitionClassProps): TransitionClasses {
  return {
    enter: { from: enterFromClass, active: enterActiveClass, to: enterToClass },
    leave: { from: leaveFromClass, active: leaveActiveClass, to: leaveToClass },
  }
}

function updateClassList(element: Element, className: string, action: 'add' | 'remove'): void {
  for (const token of className.split(/\s+/)) {
    if (!token) continue
    if (action === 'add' && element.classList.contains(token)) continue
    element.classList[action](token)
  }
}

interface ActiveClasses {
  names: Set<string>
  observer: MutationObserver
  attribute: string | null
}

const activeClasses = new WeakMap<Element, ActiveClasses>()

function restoreClasses(element: Element, active: ActiveClasses): void {
  if (element.getAttribute('class') === active.attribute) return
  for (const name of active.names) updateClassList(element, name, 'add')
  active.attribute = element.getAttribute('class')
}

function addTransitionClass(element: Element, className: string): void {
  if (!className.trim()) return
  const existing = activeClasses.get(element)
  if (existing) {
    restoreClasses(element, existing)
    updateClassList(element, className, 'add')
    existing.names.add(className)
    existing.attribute = element.getAttribute('class')
    return
  }
  updateClassList(element, className, 'add')
  const active: ActiveClasses = {
    names: new Set([className]),
    observer: new MutationObserver(() => restoreClasses(element, active)),
    attribute: element.getAttribute('class'),
  }
  active.observer.observe(element, { attributes: true, attributeFilter: ['class'] })
  activeClasses.set(element, active)
}

function removeTransitionClass(element: Element, className: string): void {
  const existing = activeClasses.get(element)
  if (existing) restoreClasses(element, existing)
  updateClassList(element, className, 'remove')
  if (!existing) return
  existing.names.delete(className)
  existing.attribute = element.getAttribute('class')
  if (!existing.names.size) {
    existing.observer.disconnect()
    activeClasses.delete(element)
  }
}

export function nextFrame(callback: () => void): () => void {
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(callback)
  })
  return () => cancelAnimationFrame(frame)
}

export function forceReflow(element: Element): number {
  return element.ownerDocument.body.offsetHeight
}

type TransitionType = 'transition' | 'animation'

interface TransitionInfo {
  type: TransitionType | null
  timeout: number
  propCount: number
  hasTransform: boolean
}

function toMilliseconds(value: string): number {
  return value === 'auto' ? 0 : Number(value.slice(0, -1).replace(',', '.')) * 1000
}

function getTimeout(delays: string[], durations: string[]): number {
  while (delays.length < durations.length) delays = delays.concat(delays)
  return Math.max(...durations.map((duration, index) => toMilliseconds(duration) + toMilliseconds(delays[index])))
}

export function getTransitionInfo(element: Element, expectedType?: TransitionType): TransitionInfo {
  const styles = window.getComputedStyle(element)
  const properties = (key: keyof CSSStyleDeclaration) => String(styles[key] || '').split(', ')
  const transitionDurations = properties('transitionDuration')
  const animationDurations = properties('animationDuration')
  const transitionTimeout = getTimeout(properties('transitionDelay'), transitionDurations)
  const animationTimeout = getTimeout(properties('animationDelay'), animationDurations)
  let timeout = Math.max(transitionTimeout, animationTimeout)
  if (expectedType === 'transition') timeout = transitionTimeout > 0 ? transitionTimeout : 0
  if (expectedType === 'animation') timeout = animationTimeout > 0 ? animationTimeout : 0
  const longerType = transitionTimeout > animationTimeout ? 'transition' : 'animation'
  const type = timeout > 0 ? (expectedType ?? longerType) : null
  const durations = type === 'transition' ? transitionDurations : animationDurations
  const transitionProperties = properties('transitionProperty').join(',')
  const hasTransform = type === 'transition' && /\b(?:transform|all)(?:,|$)/.test(transitionProperties)
  return { type, timeout, propCount: type ? durations.length : 0, hasTransform }
}

const pendingEnds = new WeakMap<Element, () => void>()
const noop = () => {}

export function whenTransitionEnds(
  element: Element,
  expectedType: TransitionType | undefined,
  explicitTimeout: number | undefined,
  resolve: () => void,
): () => void {
  pendingEnds.get(element)?.()
  const info = explicitTimeout === undefined ? getTransitionInfo(element, expectedType) : undefined
  if (info && !info.type) {
    resolve()
    return noop
  }

  const eventName = info?.type ? `${info.type}end` : undefined
  const propCount = info?.propCount ?? 0
  let ended = 0
  function onEnd(event: Event): void {
    if (event.target === element && ++ended >= propCount) finish()
  }
  function cancel(): void {
    window.clearTimeout(timer)
    if (eventName) element.removeEventListener(eventName, onEnd)
    if (pendingEnds.get(element) === cancel) pendingEnds.delete(element)
  }
  function finish(): void {
    if (pendingEnds.get(element) !== cancel) return
    cancel()
    resolve()
  }

  const timer = window.setTimeout(finish, explicitTimeout ?? (info?.timeout ?? 0) + 1)
  pendingEnds.set(element, cancel)
  if (eventName) element.addEventListener(eventName, onEnd)
  return cancel
}

interface RunningTransition {
  stop: () => void
  cancel: () => void
}

interface NodeTransitions {
  enter?: RunningTransition
  leave?: RunningTransition
  move?: () => void
  enterCancelled: boolean
}

const nodeTransitions = new WeakMap<TransitionElement, NodeTransitions>()

function getNodeTransitions(element: TransitionElement): NodeTransitions {
  const existing = nodeTransitions.get(element)
  if (existing) return existing
  const transitions: NodeTransitions = { enterCancelled: false }
  nodeTransitions.set(element, transitions)
  return transitions
}

export function runEnter(
  element: TransitionElement,
  classes: PhaseClasses,
  onDone?: () => void,
  reveal?: () => void,
): void {
  const transitions = getNodeTransitions(element)
  transitions.leave?.cancel()
  transitions.enter?.stop()
  addTransitionClass(element, classes.from)
  addTransitionClass(element, classes.active)
  reveal?.()

  let advanced = false
  let pending = true
  let cancelEnd = noop
  const cancelFrame = nextFrame(() => {
    removeTransitionClass(element, classes.from)
    addTransitionClass(element, classes.to)
    advanced = true
    cancelEnd = whenTransitionEnds(element, undefined, undefined, () => {
      transitions.enterCancelled = false
      stop()
      done()
    })
  })

  function stop(): void {
    cancelFrame()
    cancelEnd()
    if (!advanced) removeTransitionClass(element, classes.from)
    removeTransitionClass(element, classes.to)
    removeTransitionClass(element, classes.active)
    transitions.enter = undefined
  }
  function done(): void {
    if (!pending) return
    pending = false
    onDone?.()
  }
  function cancel(): void {
    if (!pending) return
    transitions.enterCancelled = true
    if (advanced) stop()
    else {
      removeTransitionClass(element, classes.to)
      removeTransitionClass(element, classes.active)
    }
    done()
  }
  transitions.enter = { stop, cancel }
}

export function runLeave(element: TransitionElement, classes: PhaseClasses, onDone: () => void): void {
  const transitions = getNodeTransitions(element)
  transitions.enter?.cancel()
  transitions.leave?.stop()
  addTransitionClass(element, classes.from)
  if (!transitions.enterCancelled) forceReflow(element)
  addTransitionClass(element, classes.active)
  if (transitions.enterCancelled) forceReflow(element)

  let cancelEnd = noop
  const cancelFrame = nextFrame(() => {
    removeTransitionClass(element, classes.from)
    addTransitionClass(element, classes.to)
    cancelEnd = whenTransitionEnds(element, undefined, undefined, () => {
      stop()
      onDone()
    })
  })

  function stop(): void {
    cancelFrame()
    cancelEnd()
    removeTransitionClass(element, classes.from)
    removeTransitionClass(element, classes.to)
    removeTransitionClass(element, classes.active)
    transitions.leave = undefined
    transitions.enter?.stop()
  }
  function cancel(): void {
    onDone()
    stop()
  }
  transitions.leave = { stop, cancel }
}

export function finishMove(element: TransitionElement): void {
  nodeTransitions.get(element)?.move?.()
}

export function hasCSSTransform(element: TransitionElement, root: Element, moveClass: string): boolean {
  const clone = element.cloneNode() as TransitionElement
  for (const className of activeClasses.get(element)?.names ?? []) updateClassList(clone, className, 'remove')
  updateClassList(clone, moveClass, 'add')
  clone.style.display = 'none'
  root.appendChild(clone)
  try {
    return getTransitionInfo(clone).hasTransform
  } finally {
    clone.remove()
  }
}

export function runMove(element: TransitionElement, moveClass: string): void {
  const transitions = getNodeTransitions(element)
  addTransitionClass(element, moveClass)
  element.style.transform = element.style.webkitTransform = element.style.transitionDuration = ''

  function onEnd(event: Event): void {
    if (event.target === element && (event as TransitionEvent).propertyName?.endsWith('transform')) stop()
  }
  function stop(): void {
    element.removeEventListener('transitionend', onEnd)
    removeTransitionClass(element, moveClass)
    transitions.move = undefined
  }
  transitions.move = stop
  element.addEventListener('transitionend', onEnd)
}

export function clearTransitions(element: TransitionElement): void {
  const transitions = nodeTransitions.get(element)
  transitions?.enter?.stop()
  transitions?.leave?.stop()
  transitions?.move?.()
  nodeTransitions.delete(element)
}
