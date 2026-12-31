import { useEffect, useState } from 'react'
import CountrySelect from '@/components/reusable/CountrySelect'
import Input from '@/components/reusable/Input'
import ProductSelect from '@/components/reusable/ProductSelect'
import RouterLink from '@/components/RouterLink'
import { useBookDemoForm } from '@/composables/useBookDemoForm'
import { useI18n } from '@/i18n'

type DropdownType = 'country' | 'product'

export default function DemoRequestCard() {
  const { t } = useI18n()
  const { form, updateForm, mengirim, kirim } = useBookDemoForm()
  const [activeDropdown, setActiveDropdown] = useState<DropdownType | null>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (target.closest('.country-selector-wrapper') || target.closest('.product-selector-wrapper')) return
      setActiveDropdown(null)
    }
    document.addEventListener('click', handleClickOutside, { passive: true })
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const handleDropdownOpen = (type: DropdownType | null) => {
    setActiveDropdown((current) => (current === type ? null : type))
  }

  return (
    <div className="w-full h-auto bg-[#D9D9D9] dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45% dark:to-[#565656]/60 p-[1px] rounded-xl">
      <div className="justify-between w-full h-full flex flex-col bg-[#F9FAFB] dark:bg-[#1D1F23] dark:border-[#FAFAFA]/25 px-8 py-10 lg:px-6 lg:py-10 rounded-xl">
        <div className="w-full h-auto">
          <p className="text-[24px] md:text-[36px] lg:text-[28px] xl:text-[36px] text-[#195279] font-[500] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
            {t('misc.let_s_seleris_together')}
          </p>
        </div>
        <div className="w-full h-auto mt-8">
          <form
            onSubmit={(event) => {
              event.preventDefault()
              kirim()
            }}
            className="flex flex-col gap-5"
          >
            <div className="w-full h-auto flex flex-col md:grid md:grid-cols-2 gap-5">
              <Input
                modelValue={form.firstName}
                onUpdateModelValue={(value) => updateForm('firstName', value)}
                name="firstname"
                label={t('misc.firstName')}
                type="text"
                placeholder={t('misc.jhon')}
                required
              />
              <Input
                modelValue={form.lastName}
                onUpdateModelValue={(value) => updateForm('lastName', value)}
                name="lastname"
                label={t('misc.lastName')}
                type="text"
                placeholder={t('misc.doe')}
              />
              <Input
                modelValue={form.company}
                onUpdateModelValue={(value) => updateForm('company', value)}
                name="company"
                label={t('misc.company')}
                type="text"
                placeholder={t('misc.your_company')}
              />
              <Input
                modelValue={form.jobTitle}
                onUpdateModelValue={(value) => updateForm('jobTitle', value)}
                name="jobtitle"
                label={t('misc.jobTitle')}
                type="text"
                placeholder={t('misc.title')}
              />
            </div>
            <div className="w-full h-auto">
              <Input
                modelValue={form.email}
                onUpdateModelValue={(value) => updateForm('email', value)}
                name="email"
                label={t('misc.email')}
                type="email"
                placeholder="example@gmail.com"
                required
              />
            </div>
            <div id="country-selector" className="w-full h-auto flex flex-col space-y-1 relative">
              <CountrySelect
                modelValue={form.country}
                onUpdateModelValue={(value) => updateForm('country', value)}
                isOpen={activeDropdown === 'country'}
                onOpen={handleDropdownOpen}
              />
            </div>
            <div id="product-selector" className="w-full h-auto flex flex-col space-y-1 relative">
              <ProductSelect
                modelValue={form.product}
                onUpdateModelValue={(value) => updateForm('product', value)}
                isOpen={activeDropdown === 'product'}
                onOpen={handleDropdownOpen}
              />
            </div>
            <div className="w-full h-auto space-y-1">
              <label htmlFor="Message">{t('misc.message')}</label>
              <textarea
                id="messageBookDemo"
                value={form.message}
                onChange={(event) => updateForm('message', event.target.value)}
                aria-label="Message Book Demo"
                className="w-full lg:h-[70px] xl:h-[130px] p-2 rounded-[8px] border-gray-300 placeholder-[6F6F6F] dark:bg-[#323232] border-[0.1px] dark:border-[#FAFAFA]/25 focus:outline-none focus:ring-1 focus:ring-[#2AB857] resize-none align-top"
                placeholder={t('misc.message')}
              />
            </div>
            <div className="w-full h-auto">
              <p className="text-[14px] md:text-[17px] text-[#6E6E6E] dark:text-[#FFFFFF]">
                {t('bookDemo.consent')}{' '}
                <RouterLink to="/privacy" className="underline">
                  {t('bookDemo.privacyPolicy')}
                </RouterLink>
              </p>
            </div>
            <div className="w-full h-auto">
              <button
                aria-label="Send Book Demo"
                type="submit"
                disabled={mengirim}
                className="w-full h-auto py-2 flex justify-center items-center bg-[#2AB857] rounded-[20px] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <p className="text-white">{mengirim ? t('bookDemo.sending') : t('bookDemo.submit')}</p>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
