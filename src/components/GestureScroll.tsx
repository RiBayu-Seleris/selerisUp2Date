import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import { Hands } from '@mediapipe/hands'
import type { Results } from '@mediapipe/hands'
import { Camera } from '@mediapipe/camera_utils'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface GestureScrollProps extends ComponentPropsWithRef<'div'> {
  enableSidebarGesture?: boolean
  disableScroll?: boolean
  onOpenSidebar?: () => void
  onCloseSidebar?: () => void
}

interface GestureMotion {
  lastHandY: number | null
  lastHandX: number | null
  targetVelocity: number
  currentVelocity: number
}

interface CameraSession {
  hands: Hands
  camera: Camera
}

const FRICTION = 0.25
const SENSITIVITY = 2500
const DEADZONE = 0.003
const MAX_VELOCITY = 50
const SWIPE_THRESHOLD = 0.06
const SWIPE_COOLDOWN = 800

const initialMotion: GestureMotion = {
  lastHandY: null,
  lastHandX: null,
  targetVelocity: 0,
  currentVelocity: 0,
}

export default function GestureScroll(props: GestureScrollProps) {
  const {
    enableSidebarGesture = false,
    disableScroll = false,
    onOpenSidebar,
    onCloseSidebar,
    className,
    ...rootProps
  } = props
  const { t } = useI18n()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [isHandDetected, setIsHandDetected] = useState(false)
  const runningRef = useRef(false)
  const sessionRef = useRef<CameraSession | null>(null)
  const animationFrameId = useRef<number | null>(null)
  const motion = useRef<GestureMotion>({ ...initialMotion })
  const lastSwipeTime = useRef(0)
  const gestureSettings = useRef({ enableSidebarGesture, disableScroll, onOpenSidebar, onCloseSidebar })

  useLayoutEffect(() => {
    gestureSettings.current = { enableSidebarGesture, disableScroll, onOpenSidebar, onCloseSidebar }
  }, [enableSidebarGesture, disableScroll, onOpenSidebar, onCloseSidebar])

  function handleResults(results: Results) {
    if (!results.multiHandLandmarks?.length) {
      setIsHandDetected(false)
      motion.current = { ...initialMotion }
      return
    }

    const landmarks = results.multiHandLandmarks[0]
    const fingertip = landmarks[8]
    if (fingertip.y > landmarks[6].y) return

    setIsHandDetected(true)

    const movement = motion.current
    const settings = gestureSettings.current

    if (settings.enableSidebarGesture && window.innerWidth < 1024) {
      if (movement.lastHandX !== null) {
        const horizontalDelta = movement.lastHandX - fingertip.x
        const now = performance.now()
        if (Math.abs(horizontalDelta) > SWIPE_THRESHOLD && now - lastSwipeTime.current > SWIPE_COOLDOWN) {
          if (horizontalDelta > 0) settings.onOpenSidebar?.()
          else settings.onCloseSidebar?.()
          lastSwipeTime.current = now
          motion.current = { ...initialMotion }
          return
        }
      }
      movement.lastHandX = fingertip.x
    }

    if (movement.lastHandY !== null) {
      const verticalDelta = movement.lastHandY - fingertip.y
      if (Math.abs(verticalDelta) > DEADZONE) {
        movement.targetVelocity = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, verticalDelta * SENSITIVITY))
      }
    }
    movement.lastHandY = fingertip.y
  }

  async function initializeCamera(video: HTMLVideoElement): Promise<CameraSession> {
    if (sessionRef.current) return sessionRef.current
    const hands = new Hands({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
    })
    hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 0,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    })
    hands.onResults((results) => {
      if (sessionRef.current?.hands === hands) handleResults(results)
    })

    const camera = new Camera(video, {
      onFrame: async () => {
        if (!runningRef.current || sessionRef.current?.hands !== hands) return
        await hands.send({ image: video })
      },
      width: 640,
      height: 480,
    })
    sessionRef.current = { hands, camera }
    return sessionRef.current
  }

  function startScrollLoop() {
    function loop() {
      if (!runningRef.current) return
      const movement = motion.current
      movement.currentVelocity += (movement.targetVelocity - movement.currentVelocity) * FRICTION
      if (!gestureSettings.current.disableScroll && Math.abs(movement.currentVelocity) > 0.1) {
        window.scrollBy(0, movement.currentVelocity)
      }
      animationFrameId.current = requestAnimationFrame(loop)
    }
    loop()
  }

  async function start() {
    const video = videoRef.current
    if (!video) return
    const session = await initializeCamera(video)
    if (sessionRef.current !== session) return
    motion.current = { ...initialMotion }
    runningRef.current = true
    setIsRunning(true)
    void session.camera.start().then(() => {
      if (sessionRef.current !== session) return session.camera.stop()
    })
    startScrollLoop()
  }

  const stop = useCallback(() => {
    runningRef.current = false
    setIsRunning(false)
    setIsHandDetected(false)
    void sessionRef.current?.camera.stop()
    if (animationFrameId.current !== null) {
      cancelAnimationFrame(animationFrameId.current)
      animationFrameId.current = null
    }
    motion.current = { ...initialMotion }
  }, [])

  function toggle() {
    if (runningRef.current) stop()
    else void start()
  }

  useEffect(() => {
    return () => {
      stop()
      const session = sessionRef.current
      sessionRef.current = null
      void session?.hands.close()
    }
  }, [stop])

  return (
    <>
      <div
        className={classNames('w-full h-full text-black flex items-center justify-center', className)}
        {...rootProps}
      >
        <button onClick={toggle}>{isRunning ? '-' : '+'}</button>
      </div>
      {isHandDetected ? (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white text-xs px-2 py-1 rounded">
          {t('misc.hand_detected')}
        </div>
      ) : null}
      <video ref={videoRef} className="hidden" />
    </>
  )
}
