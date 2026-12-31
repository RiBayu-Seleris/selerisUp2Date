import { useEffectEvent, useLayoutEffect, useRef, useState } from 'react'

const TYPING_START_DELAY = 350
const KEYSTROKE_INTERVAL = 42
const SUBMIT_DELAY = 600
const ANSWER_DELAY = 420
const NEXT_EXCHANGE_DELAY = 4200

interface ConversationExchange {
  question: string
  answer: string
}

interface TypedConversationOptions {
  exchanges: readonly ConversationExchange[]
  isActive: boolean
  prefersReducedMotion: boolean
  onSend: () => void
}

export function useTypedConversation(options: TypedConversationOptions) {
  const { exchanges, isActive, onSend, prefersReducedMotion } = options
  const [typedQuestion, setTypedQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [isAnswerShown, setIsAnswerShown] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const currentOptions = useRef(options)
  const exchangeIndex = useRef(0)
  const timerId = useRef(0)
  const isAnswered = useRef(false)

  const currentExchange = () => currentOptions.current.exchanges[exchangeIndex.current]
  const stopTimer = () => window.clearTimeout(timerId.current)

  const revealAnswer = () => {
    setIsSending(false)
    setIsAnswerShown(true)
    isAnswered.current = true
    timerId.current = window.setTimeout(showNextExchange, NEXT_EXCHANGE_DELAY)
  }

  const submitQuestion = () => {
    stopTimer()
    setTypedQuestion(currentExchange().question)
    setIsSending(true)
    currentOptions.current.onSend()
    timerId.current = window.setTimeout(revealAnswer, ANSWER_DELAY)
  }

  const typeQuestion = (length: number) => {
    const { question } = currentExchange()
    setTypedQuestion(question.slice(0, length))
    if (length < question.length) {
      timerId.current = window.setTimeout(() => typeQuestion(length + 1), KEYSTROKE_INTERVAL)
      return
    }
    timerId.current = window.setTimeout(submitQuestion, SUBMIT_DELAY)
  }

  const playExchange = () => {
    stopTimer()
    const exchange = currentExchange()
    setIsSending(false)
    setIsAnswerShown(false)
    isAnswered.current = false
    setAnswer(exchange.answer)
    if (currentOptions.current.prefersReducedMotion) {
      setTypedQuestion(exchange.question)
      setIsAnswerShown(true)
      return
    }
    setTypedQuestion('')
    timerId.current = window.setTimeout(() => typeQuestion(1), TYPING_START_DELAY)
  }

  function showNextExchange() {
    exchangeIndex.current = (exchangeIndex.current + 1) % currentOptions.current.exchanges.length
    playExchange()
  }

  const sendNow = () => {
    if (currentOptions.current.prefersReducedMotion) {
      showNextExchange()
      return
    }
    if (isAnswered.current) showNextExchange()
    submitQuestion()
  }

  const restartPlayback = useEffectEvent(playExchange)

  useLayoutEffect(() => {
    const previous = currentOptions.current
    currentOptions.current = { exchanges, isActive, onSend, prefersReducedMotion }
    if (previous.isActive !== isActive) {
      if (isActive) restartPlayback()
      else window.clearTimeout(timerId.current)
    }
    if (isActive && (previous.exchanges !== exchanges || previous.prefersReducedMotion !== prefersReducedMotion)) {
      restartPlayback()
    }
  }, [exchanges, isActive, onSend, prefersReducedMotion])

  useLayoutEffect(() => () => window.clearTimeout(timerId.current), [])

  return { typedQuestion, answer, isAnswerShown, isSending, sendNow }
}
