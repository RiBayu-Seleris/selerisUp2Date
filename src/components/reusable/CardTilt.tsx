import { useImperativeHandle, useRef, useState } from 'react'
import type { ComponentPropsWithRef, MouseEvent } from 'react'
import { classNames } from '@/utils/classNames'
import styles from './CardTilt.module.css'

export interface CardTiltProps extends ComponentPropsWithRef<'div'> {
  image: string
}

export default function CardTilt(props: CardTiltProps) {
  const { image, className, style, ref, onMouseMove, onMouseLeave, ...attributes } = props
  const card = useRef<HTMLDivElement>(null)
  const [transformStyle, setTransformStyle] = useState('perspective(1000px)')

  useImperativeHandle(ref, () => card.current!, [])

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (card.current) {
      const cardRect = card.current.getBoundingClientRect()
      const centerX = cardRect.left + cardRect.width / 2
      const centerY = cardRect.top + cardRect.height / 2

      const deltaX = event.clientX - centerX
      const deltaY = event.clientY - centerY

      const rotateX = (-deltaY / 20).toFixed(2)
      const rotateY = (deltaX / 20).toFixed(2)

      setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`)
    }

    onMouseMove?.(event)
  }

  function resetTransform(event: MouseEvent<HTMLDivElement>) {
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg)')
    onMouseLeave?.(event)
  }

  return (
    <div
      ref={card}
      className={classNames(
        styles.animatedBorderWrapper,
        'group w-[222px] h-[80px] p-[1px] rounded-xl transition-all duration-300 ease-out',
        className,
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTransform}
      style={{ transform: transformStyle, ...style }}
      {...attributes}
    >
      <div
        className={classNames(
          'flex w-full h-full rounded-xl transition-transform duration-300 ease-out justify-center items-center',
          'bg-[#F9FAFB] hover:bg-white dark:bg-[#1D1F23] dark:border-[#FAFAFA]/25',
        )}
      >
        <div className="flex w-full h-full justify-center items-center">
          <img
            src={image}
            alt="partner logo"
            className="w-[200px] h-full object-contain filter grayscale group-hover:filter-none transition duration-300"
          />
        </div>
      </div>
    </div>
  )
}
