import type { ComponentPropsWithRef } from 'react'
import ChatIcon from '@/components/icons/ChatIcon'
import CallIcon from '@/components/icons/CallIcon'
import { useContactForm } from '@/composables/useContactForm'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './TouchMobile.module.css'

export interface TouchMobileProps extends ComponentPropsWithRef<'div'> {}

export default function TouchMobile(props: TouchMobileProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()
  const { form, setForm, mengirim, kirim } = useContactForm()

  return (
    <div
      className={classNames(
        'lg:hidden flex flex-col w-full h-auto bg-[#F3F4F6] dark:bg-[#1E1F1C] py-5 px-3 rounded-3xl gap-y-8',
        styles.contactMobile,
        className,
      )}
      {...rootProps}
    >
      <div className="flex w-full h-auto rounded-3xl">
        <iframe
          title={t('contact.mapTitle')}
          className="w-full h-[300px] rounded-3xl border-2"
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
      <div className="flex w-full h-auto">
        <div className="flex flex-col sm:flex-row w-full h-auto justify-between gap-8">
          <div className="flex flex-col w-full h-auto py-5 bg-[#FAFAFA] dark:bg-[#323232] rounded-2xl">
            <div className="flex w-full justify-center items-center mb-2">
              <div
                className={classNames(
                  'flex w-12 h-12 rounded-full bg-[#FFFFFF] dark:bg-[#6F6F6F] text-[#2AB857] dark:text-[#FAFAFA]',
                  'justify-center items-center shadow-lg',
                )}
              >
                <ChatIcon />
              </div>
            </div>
            <div className="flex w-full justify-center items-center">
              <p
                className={classNames(
                  'text-[16px] text-[#195279] dark:text-[#FAFAFA] font-[600] dark:text-transparent dark:bg-clip-text',
                  'dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
                )}
              >
                {t('contact.chatTitle')}
              </p>
            </div>
            <div className="flex w-full justify-center items-center">
              <p className="text-[14px] text-[#ACACAC]">{t('contact.chatSubtitle')}</p>
            </div>
            <div className="flex w-full justify-center items-center">
              <a href="mailto:info@seleris.ai" className="text-[#2AB857] text-[14px]">
                info@seleris.ai
              </a>
            </div>
          </div>
          <div className="flex flex-col w-full h-auto py-5 bg-[#FAFAFA] dark:bg-[#323232] rounded-2xl">
            <div className="flex w-full justify-center items-center mb-2">
              <div
                className={classNames(
                  'flex w-12 h-12 rounded-full bg-[#FFFFFF] dark:bg-[#6F6F6F] text-[#2AB857] dark:text-[#FAFAFA]',
                  'justify-center items-center shadow-lg',
                )}
              >
                <CallIcon />
              </div>
            </div>
            <div className="flex w-full justify-center items-center">
              <p
                className={classNames(
                  'ttext-[16px] text-[#195279] font-[600] dark:text-transparent dark:bg-clip-text',
                  'dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
                )}
              >
                {t('contact.callTitle')}
              </p>
            </div>
            <div className="flex w-full justify-center items-center">
              <p className="text-[14px] text-[#ACACAC]">{t('contact.callHours')}</p>
            </div>
            <div className="flex w-full justify-center items-center">
              <p className="text-[#2AB857] text-[14px]">+62 (21) 7883 5193</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full h-auto">
        <div className="flex flex-col w-full h-auto bg-[#FAFAFA] dark:bg-[#323232] rounded-2xl px-5 py-6">
          <div className="flex flex-col w-full">
            <p className="text-[20px] font-semibold text-[#195279] dark:text-[#FAFAFA]">
              {`${t('contact.titleMobile1')} `}
              <span className="text-[#2AB857] dark:text-[#FAFAFA]">{t('contact.titleMobile2')}</span>
            </p>
            <p className="text-[#195279] text-[14px] dark:text-[#FAFAFA]">{t('contact.subtitle')}</p>
          </div>
          <div className="flex flex-col w-full mt-5 mb-4">
            <div className="w-full mb-2">
              <label htmlFor="fullname">{t('contact.fullName')}</label>
            </div>
            <div className="w-full">
              <input
                id="fullname"
                value={form.name}
                onChange={(event) => {
                  setForm((currentForm) => ({ ...currentForm, name: event.currentTarget.value }))
                }}
                name="fullname"
                type="text"
                className={classNames(
                  'w-full p-2 rounded-[8px] border-gray-300 placeholder-[6F6F6F] dark:bg-[#323232] border-[0.1px]',
                  'dark:border-[#FAFAFA]/25 focus:outline-none focus:ring-1 focus:ring-[#2AB857]',
                  'dark:focus:border-none',
                )}
              />
            </div>
          </div>
          <div className="flex flex-col w-full mb-4">
            <div className="w-full mb-2">
              <label htmlFor="email">{t('contact.emailLabel')}</label>
            </div>
            <div className="w-full">
              <input
                id="email"
                value={form.email}
                onChange={(event) => {
                  setForm((currentForm) => ({ ...currentForm, email: event.currentTarget.value }))
                }}
                name="email"
                type="email"
                className={classNames(
                  'w-full p-2 rounded-[8px] border-gray-300 placeholder-[6F6F6F] dark:bg-[#323232] border-[0.1px]',
                  'dark:border-[#FAFAFA]/25 focus:outline-none focus:ring-1 focus:ring-[#2AB857]',
                  'dark:focus:border-none',
                )}
              />
            </div>
          </div>
          <div className="flex flex-col w-full mb-4">
            <div className="w-full mb-2">
              <label htmlFor="message">{t('contact.messageLabel')}</label>
            </div>
            <div className="w-full">
              <textarea
                id="message"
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
              aria-label="Kirim Get In Touch Mobile"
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
  )
}
