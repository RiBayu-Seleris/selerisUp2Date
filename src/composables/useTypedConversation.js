import { onBeforeUnmount, ref, watch } from "vue";

const TYPING_START_DELAY = 350;
const KEYSTROKE_INTERVAL = 42;
const SUBMIT_DELAY = 600;
const ANSWER_DELAY = 420;
const NEXT_EXCHANGE_DELAY = 4200;

export function useTypedConversation({
  exchanges,
  isActive,
  prefersReducedMotion,
  onSend,
}) {
  const typedQuestion = ref("");
  const answer = ref("");
  const isAnswerShown = ref(false);
  const isSending = ref(false);
  let exchangeIndex = 0;
  let timerId = 0;
  let isAnswered = false;

  const currentExchange = () => exchanges.value[exchangeIndex];

  const stopTimer = () => clearTimeout(timerId);

  const revealAnswer = () => {
    isSending.value = false;
    isAnswerShown.value = true;
    isAnswered = true;
    timerId = setTimeout(showNextExchange, NEXT_EXCHANGE_DELAY);
  };

  const submitQuestion = () => {
    stopTimer();
    typedQuestion.value = currentExchange().question;
    isSending.value = true;
    onSend();
    timerId = setTimeout(revealAnswer, ANSWER_DELAY);
  };

  const typeQuestion = (length) => {
    const { question } = currentExchange();
    typedQuestion.value = question.slice(0, length);
    if (length < question.length) {
      timerId = setTimeout(() => typeQuestion(length + 1), KEYSTROKE_INTERVAL);
      return;
    }
    timerId = setTimeout(submitQuestion, SUBMIT_DELAY);
  };

  const playExchange = () => {
    stopTimer();
    const exchange = currentExchange();
    isSending.value = false;
    isAnswerShown.value = false;
    isAnswered = false;
    answer.value = exchange.answer;
    if (prefersReducedMotion.value) {
      typedQuestion.value = exchange.question;
      isAnswerShown.value = true;
      return;
    }
    typedQuestion.value = "";
    timerId = setTimeout(() => typeQuestion(1), TYPING_START_DELAY);
  };

  function showNextExchange() {
    exchangeIndex = (exchangeIndex + 1) % exchanges.value.length;
    playExchange();
  }

  const sendNow = () => {
    if (prefersReducedMotion.value) {
      showNextExchange();
      return;
    }
    if (isAnswered) showNextExchange();
    submitQuestion();
  };

  watch(isActive, (active) => {
    if (active) {
      playExchange();
      return;
    }
    stopTimer();
  });

  watch([exchanges, prefersReducedMotion], () => {
    if (isActive.value) playExchange();
  });

  onBeforeUnmount(stopTimer);

  return { typedQuestion, answer, isAnswerShown, isSending, sendNow };
}
