import { useMemo, useRef } from 'react'
import type { HTMLAttributes } from 'react'
import AskChatBox from '@/components/Solutions/Ask/AskChatBox'
import { useAskMosaic } from '@/composables/useAskMosaic'
import { useTypedConversation } from '@/composables/useTypedConversation'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './SolutionAsk.module.css'

type AskExchangeMessage = {
  question: string
  answer: string
}

export interface SolutionAskProps extends HTMLAttributes<HTMLElement> {
  slug: string
}

export default function SolutionAsk(props: SolutionAskProps) {
  const { slug, className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const textKey = `solutions.${slug}.showcase.ask`
  const exchanges = useMemo(
    () =>
      tm<AskExchangeMessage[]>(`${textKey}.exchanges`).map((exchange) => ({
        question: rt(exchange.question),
        answer: rt(exchange.answer),
      })),
    [textKey, tm, rt],
  )

  const mosaic = useAskMosaic({ boxRef, canvasRef })
  const { typedQuestion, answer, isAnswerShown, isSending, sendNow } = useTypedConversation({
    exchanges,
    isActive: mosaic.isVisible,
    prefersReducedMotion: mosaic.prefersReducedMotion,
    onSend: mosaic.triggerWave,
  })

  return (
    <section data-aos="fade-up" className={classNames('px-8 xls:px-8 2xls:px-0', className)} {...attributes}>
      <div ref={boxRef} className={styles.askPanel}>
        <canvas ref={canvasRef} className={styles.askCanvas} aria-hidden="true" />
        <div className={styles.askFrame}>
          <div className={styles.askCard}>
            <p className={styles.askTitle}>{t(`${textKey}.title`)}</p>
            <AskChatBox
              typedQuestion={typedQuestion}
              answer={answer}
              isAnswerShown={isAnswerShown}
              isSending={isSending}
              onSend={sendNow}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
