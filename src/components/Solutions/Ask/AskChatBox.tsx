import type { HTMLAttributes } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './AskChatBox.module.css'

export interface AskChatBoxProps extends HTMLAttributes<HTMLDivElement> {
  typedQuestion: string
  answer: string
  isAnswerShown: boolean
  isSending: boolean
  onSend?: () => void
}

export default function AskChatBox(props: AskChatBoxProps) {
  const { typedQuestion, answer, isAnswerShown, isSending, onSend, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <div className={classNames(styles.askBox, className)} {...attributes}>
      <p className={styles.askQuestion}>
        <span>{typedQuestion}</span>
        <i aria-hidden="true" />
      </p>
      <p className={classNames(styles.askAnswer, { [styles.isShown]: isAnswerShown })}>{answer}</p>
      <div className={styles.askBar}>
        <span className={styles.askChip}>{t('solutionPage.showcase.assistant')}</span>
        <button
          type="button"
          className={classNames(styles.askSend, { [styles.isSending]: isSending })}
          aria-label={t('solutionPage.showcase.sendQuestion')}
          onClick={() => onSend?.()}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 4 20 12 5 20 8 12ZM8 12H13" />
          </svg>
        </button>
      </div>
    </div>
  )
}
