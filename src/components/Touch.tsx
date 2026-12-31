import type { ComponentPropsWithRef, KeyboardEvent } from 'react'
import TouchMobile from '@/components/TouchMobile'
import { useContactForm } from '@/composables/useContactForm'
import ChatIcon from '@/components/icons/ChatIcon'
import CallIcon from '@/components/icons/CallIcon'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import './Touch.css'

export interface TouchProps extends ComponentPropsWithRef<'div'> {}

export default function Touch(props: TouchProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()
  const { form, setForm, mengirim, kirim } = useContactForm()

  function handleContactKeyUp(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') void kirim()
  }

  return (
    <div className={classNames('lg:mt-0', className)} {...rootProps}>
      <div
        className={classNames(
          'hidden lg:block w-full lg:h-[630px] xl:h-auto bg-touch dark:bg-touchDark bg-cover bg-no-repeat lg:px-6',
          'xl:px-8 xl:pt-24 lg:pt-20 pb-10 rounded-b-3xl rounded-tr-[3rem]',
        )}
      >
        <div className="flex flex-row w-full h-auto gap-5">
          <div
            className={classNames(
              'w-[45%] lg:h-[530px] xl:h-[580px] p-[1px] bg-[#D9D9D9] dark:bg-gradient-to-tr dark:from-[#17181A]',
              'dark:from-45% dark:to-[#565656] shadow-lg rounded-3xl',
            )}
          >
            <div className="w-full h-full bg-[#FAFAFA] dark:bg-[#323232] rounded-3xl py-3 lg:px-5 xl:px-7">
              <div className="flex flex-col w-full h-full">
                <div className="w-full h-auto py-5">
                  <p className="text-4xl xl:text-[38px] pb-3 font-[500] text-[#195279] dark:text-[#FAFAFA]">
                    {`${t('contact.title1')} `}
                    <span className="text-[#2AB857] dark:text-[#FAFAFA]">{t('contact.title2')}</span>
                  </p>
                  <p className="base:text-base xl:text-[16px] text-[#195279] font-[500] dark:text-[#FAFAFA]">
                    {t('contact.subtitle')}
                  </p>
                </div>
                <div className="flex flex-col w-full lg:mb-3 xl:mb-4">
                  <div className="w-full mb-2">
                    <p className="text-[14px] font-[500] dark:text-[#6F6F6F]">{t('contact.fullName')}</p>
                  </div>
                  <div className="w-full">
                    <input
                      value={form.name}
                      onChange={(event) => {
                        setForm((currentForm) => ({ ...currentForm, name: event.currentTarget.value }))
                      }}
                      name="fullname"
                      type="text"
                      className={classNames(
                        'w-full p-2 rounded-[8px] border-gray-300 placeholder-[6F6F6F] dark:bg-[#323232]',
                        'border-[0.1px] dark:border-[#FAFAFA]/25 focus:outline-none focus:ring-1 focus:ring-[#2AB857]',
                        'dark:focus:border-[0.1px]',
                      )}
                      placeholder={t('contact.fullNamePlaceholder')}
                      onKeyUp={handleContactKeyUp}
                    />
                  </div>
                </div>
                <div className="flex flex-col w-full lg:mb-3 xl:mb-4">
                  <div className="w-full mb-2">
                    <p className="text-[14px] font-[500] dark:text-[#6F6F6F]">{t('contact.emailLabel')}</p>
                  </div>
                  <div className="w-full">
                    <input
                      value={form.email}
                      onChange={(event) => {
                        setForm((currentForm) => ({ ...currentForm, email: event.currentTarget.value }))
                      }}
                      name="email"
                      type="email"
                      className={classNames(
                        'w-full p-2 rounded-[8px] border-gray-300 placeholder-[6F6F6F] dark:bg-[#323232]',
                        'border-[0.1px] dark:border-[#FAFAFA]/25 focus:outline-none focus:ring-1 focus:ring-[#2AB857]',
                        'dark:focus:border-[0.1px]',
                      )}
                      placeholder={t('contact.emailPlaceholder')}
                      onKeyUp={handleContactKeyUp}
                    />
                  </div>
                </div>
                <div className="flex flex-col w-full lg:mb-3 xl:mb-4">
                  <div className="w-full mb-2">
                    <p className="text-[14px] font-[500] dark:text-[#6F6F6F]">{t('contact.messageLabel')}</p>
                  </div>
                  <div className="w-full">
                    <textarea
                      value={form.message}
                      onChange={(event) => {
                        setForm((currentForm) => ({ ...currentForm, message: event.currentTarget.value }))
                      }}
                      name="message"
                      className={classNames(
                        'w-full lg:h-[70px] xl:h-[130px] p-2 rounded-[8px] border-gray-300 placeholder-[6F6F6F]',
                        'dark:bg-[#323232] border-[0.1px] dark:border-[#FAFAFA]/25 focus:outline-none focus:ring-1',
                        'focus:ring-[#2AB857] resize-none align-top',
                      )}
                      placeholder={t('contact.messagePlaceholder')}
                    />
                  </div>
                </div>
                <div className="flex w-full h-auto rounded-lg mt-2">
                  <button
                    aria-label="Kirim Get In Touch"
                    type="button"
                    disabled={mengirim}
                    className={classNames(
                      'w-full h-12 bg-[#2AB857] text-white rounded-lg transition-opacity disabled:opacity-60',
                      'disabled:cursor-not-allowed',
                    )}
                    onClick={kirim}
                  >
                    {mengirim ? t('contact.sending') : t('contact.submit')}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col w-[55%] h-auto justify-between gap-5 rounded-3xl">
            <div
              className={classNames(
                'flex w-full lg:h-[60%] xl:h-[65%] p-[1px] bg-[#D9D9D9] dark:bg-gradient-to-tr dark:from-[#17181A]',
                'dark:from-45% dark:to-[#565656] shadow-lg rounded-3xl',
              )}
            >
              <div className="flex w-full h-full bg-[#FAFAFA] dark:bg-[#323232] rounded-3xl p-3">
                <div className="flex w-full h-full rounded-xl">
                  <iframe
                    title={t('contact.mapTitle')}
                    className="w-full h-full rounded-2xl"
                    src={
                      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.8339793616797!2d106.833140' +
                      '07441082!3d-6.285542461522718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6' +
                      '9f3001660852f%3A0x1ac61febb98f4350!2sSeleris%20Development%20Office!5e0!3m2!1sid!2sid' +
                      '!4v1751444288952!5m2!1sid!2sid'
                    }
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-row w-full lg:h-[40%] xl:h-[35%] gap-5">
              <div
                className={classNames(
                  'w-full h-full p-[1px] bg-[#D9D9D9] dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45%',
                  'dark:to-[#565656] shadow-lg rounded-xl',
                )}
              >
                <div className="flex w-full h-full bg-[#FAFAFA] dark:bg-[#323232] rounded-xl">
                  <div className="flex flex-col w-full py-3 gap-2 items-center justify-center">
                    <div className="flex w-full justify-center items-center mb-2">
                      <div
                        className={classNames(
                          'flex w-12 h-12 rounded-full bg-[#FFFFFF] dark:bg-[#6F6F6F] text-[#2AB857]',
                          'dark:text-[#FAFAFA] justify-center items-center shadow-lg',
                        )}
                      >
                        <ChatIcon />
                      </div>
                    </div>
                    <div className="flex w-full justify-center items-center">
                      <p
                        className={classNames(
                          'lg:text-xl xl:text-[24px] text-[#195279] font-[500] dark:text-transparent',
                          'dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4]',
                          'dark:to-[#AAAAAA]',
                        )}
                      >
                        {t('contact.chatTitle')}
                      </p>
                    </div>
                    <div className="flex w-full justify-center items-center lg:px-5">
                      <p className="lg:text-sm xl:text-[14px] font-[400] text-[#ACACAC] text-center">
                        {t('contact.chatSubtitle')}
                      </p>
                    </div>
                    <div className="flex w-full justify-center items-center">
                      <a href="mailto:info@seleris.ai" className="text-[#2AB857] xl:text-[14px]">
                        info@seleris.ai
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={classNames(
                  'w-full h-full p-[1px] bg-[#D9D9D9] dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45%',
                  'dark:to-[#565656] shadow-lg rounded-xl',
                )}
              >
                <div className="flex w-full h-full bg-[#FAFAFA] dark:bg-[#323232] rounded-xl">
                  <div className="flex flex-col w-full py-3 gap-2 items-center justify-center">
                    <div className="flex w-full justify-center items-center mb-2">
                      <div
                        className={classNames(
                          'flex w-12 h-12 rounded-full bg-[#FFFFFF] dark:bg-[#6F6F6F] text-[#2AB857]',
                          'dark:text-[#FAFAFA] justify-center items-center shadow-lg',
                        )}
                      >
                        <CallIcon />
                      </div>
                    </div>
                    <div className="flex w-full justify-center items-center">
                      <p
                        className={classNames(
                          'text-2xl xl:text-[24px] text-[#195279] font-[500] dark:text-transparent dark:bg-clip-text',
                          'dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
                        )}
                      >
                        {t('contact.callTitle')}
                      </p>
                    </div>
                    <div className="flex w-full justify-center items-center">
                      <p className="text-md xl:text-[14px] font-[400] text-[#ACACAC]">{t('contact.callHours')}</p>
                    </div>
                    <div className="flex w-full justify-center items-center">
                      <p className="text-[#2AB857] xl:text-[14px] font-[400]">{' +62 (21) 7883 5193 '}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <TouchMobile />
    </div>
  )
}
