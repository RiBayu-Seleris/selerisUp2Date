import { useLocalizedList } from '@/utils/i18nList'
import HeroText from '@productComponents/HeroText'
import AboutUs from '@productComponents/AboutUs'
import AboutUsDescription from '@productComponents/AboutUsDescription'
import ApplicationWorkText from '@productComponents/ApplicationWorkText'
import ApplicationWorkSlider from '@productComponents/ApplicationWorkSlider'
import TitleAndSubCard from '@productComponents/TitleAndSubCard'
import ClientCardFrameProduct from '@productComponents/ClientCardFrameProduct'
import FaqFrame from '@productComponents/FaqFrame'
import DownloadFrame from '@productComponents/DownloadFrame'
import DemoCtaCard from '@productComponents/DemoCtaCard'
import playstore from '@/assets/images/playstore.png'
import { scrollToSection } from '@/utils/scrollToSection'
import TestimonialCommentFrame from '@productComponents/TestimonialCommentFrame'
import CircleGradientLeft from '@productComponents/Svg/CircleGradientLeft'
import CircleGradient from '@productComponents/Svg/CircleGradient'
import CircleGradientRight from '@productComponents/Svg/CircleGradientRight'
import CardWithIcon from '@productComponents/CardWithIcon'
import EasyQuickText from '@productComponents/EasyQuickText'
import imageAbout from '@/assets/Products/images/Assure/assure.png'
import FrameLineWorks from '@productComponents/Svg/AssureDescriptionWork'
import DownloadImage from '@/assets/Products/images/Assure/download-assure.png'
import { assureHealthCheck } from '@/Data/Products/Assure/AssureHealthCheck'
import { assureFaq } from '@/Data/Products/Assure/AssureFaq'
import { assureWorkSteps } from '@/Data/Products/Assure/AssureWorkSteps'
import { clientLogos } from '@/Data/Products/Assure/AssureClients'
import { assureTestimonials } from '@/Data/Products/Assure/AssureTestimonials'
import { classNames } from '@/utils/classNames'
import styles from './Assure.module.css'
import { useI18n } from '@/i18n'

const stepsWithPath = assureWorkSteps.map((step) => ({
  ...step,
  image: new URL(`/src/assets/Products/images/Assure/${step.image}`, import.meta.url).href,
}))

export default function Assure() {
  const { t } = useI18n()
  const localizedHealthCheck = useLocalizedList('products.assure.healthCheck', assureHealthCheck, [
    'title',
    'description',
  ])
  const localizedFaq = useLocalizedList('products.assure.faq', assureFaq, ['question', 'answer'])
  const localizedTestimonials = useLocalizedList('products.shared.testimonialsB2B', assureTestimonials, [
    'comment',
    'authorName',
    'authorPosition',
  ])
  const localizedSteps = useLocalizedList('products.shared.workSteps', stepsWithPath, ['title', 'description'])

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <section className="relative w-full h-full rounded-[20px] z-20 p-4" id="hero">
        <div className="relative w-full h-auto pb-[160px] md:pb-[316px] rounded-[20px] z-20">
          <HeroText
            className="relative"
            title={t('products.assure.hero.title')}
            subtitle={t('products.assure.hero.subtitle')}
            titlecolor="text-[#0B3A5A]"
            subtitlecolor="text-[#0E4BC7]"
            description={t('products.assure.hero.description')}
            descriptioncolor="text-[#6F6F6F]"
          >
            <div className="flex flex-wrap justify-center gap-3 px-10 sm:px-0 pt-2 md:pt-3">
              <a
                href="/book-a-demo"
                target="_blank"
                rel="noopener noreferrer"
                className={classNames(
                  styles.assureCta,
                  'inline-flex items-center justify-center gap-2 h-11 md:h-12 px-6 rounded-full bg-[#0E4BC7] text-white text-[14px] md:text-[16px] font-medium',
                )}
              >
                {t('products.assure.demoButton')}{' '}
                <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
                  <path
                    d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#howapplicationwork"
                className={classNames(
                  styles.assureCtaGhost,
                  'inline-flex items-center justify-center h-11 md:h-12 px-6 rounded-full border border-[#0E4BC7]/30 bg-white text-[#0E4BC7] text-[14px] md:text-[16px] font-medium',
                )}
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  scrollToSection('howapplicationwork')
                }}
              >
                {t('products.assure.howButton')}
              </a>
            </div>
          </HeroText>
        </div>
        <div className="relative w-full max-w-[1440px] mx-auto h-auto flex -mt-[120px] md:-mt-[250px]">
          <CircleGradientLeft
            heightClass="h-[300px] md:h-[470px] xl:h-[470px]"
            positionClass="-top-[50px] md:-top-[90px] xl:-top-[100px] -left-[190px] md:-left-[230px] xl:-left-[90px]"
          />
          <CircleGradient
            heightClass="h-[200px] md:h-[400px] xl:h-[700px]"
            positionClass="-top-[20px] md:-top-[40px] xl:-top-[50px] left-1/2 transform -translate-x-1/2"
          />
          <CircleGradientRight
            heightClass="h-[300px] md:h-[470px] xl:h-[470px]"
            positionClass="-top-[50px] md:-top-[90px] xl:-top-[100px] -right-[190px] md:-right-[230px] xl:-right-[90px]"
          />
          <div className="w-full h-auto flex mt-[0px]">
            <div className="w-full h-auto flex justify-center items-center">
              <figure className="w-auto max-w-max h-auto flex xl:-ml-0">
                <img
                  src="/assets/images/product-hero-image/assure.png"
                  alt=""
                  className="w-full h-[190px] md:h-[450px] lg:h-[600px] object-contain z-40"
                />
              </figure>
            </div>
          </div>
        </div>
        <div className="w-full max-w-sm mx-auto h-auto max-smallest:px-8 px-0 mt-8 md:mt-12">
          <div className="w-full h-auto flex justify-center">
            <a
              href="https://play.google.com/store/search?q=blooxia&c=apps&hl=id"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full h-auto justify-start"
            >
              <figure className="w-full h-auto">
                <img
                  src={playstore}
                  alt="Playstore"
                  className="w-full h-[30px] md:h-[36px] lg:h-[40px] object-contain object-center"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </a>
          </div>
        </div>
      </section>
      <section data-aos="fade-up" className="relative w-full h-auto max-w-[1440px] mx-auto" id="about">
        <div className="relative w-full flex flex-col justify-center items-center z-20 mt-16 md:mt-20 lg:mt-40 px-8">
          <AboutUs
            title={t('products.shared.aboutUs')}
            subtitle={t('products.assure.name')}
            subtitleColor="text-[#0E4BC7]"
          />
          <div className="w-full h-auto mt-10 md:mt-10 lg:mt-10">
            <AboutUsDescription
              image={imageAbout}
              title={t('products.assure.about.title')}
              description={t('products.assure.about.description')}
            />
          </div>
        </div>
      </section>
      <section
        data-aos="fade-up"
        className="relative w-full h-auto max-w-[1440px] mx-auto mt-14 lg:mt-20 scroll-mt-[80px]"
        id="howapplicationwork"
      >
        <div className="relative w-full flex flex-col justify-center items-center z-20">
          <ApplicationWorkText productname={t('products.assure.name')} textcolor="text-[#0E4BC7]" />
          <div className="relative w-full h-auto mt-10 md:mt-12 lg:mt-14">
            <ApplicationWorkSlider
              circleColor="bg-gradient-to-b from-[#2B7C3F] to-[#30C254]"
              textcolor="text-[#0E4BC7]"
              steps={localizedSteps}
            >
              <FrameLineWorks />
            </ApplicationWorkSlider>
          </div>
        </div>
      </section>
      <section data-aos="fade-up" className="relative w-full h-auto max-w-[1440px] mx-auto px-8 mt-20" id="easyquick">
        <div className="w-full h-auto flex flex-col px-8 pt-14 pb-20 bg-[#F3F4F6] rounded-[20px]">
          <div className="w-full h-auto flex flex-col gap-y-2">
            <EasyQuickText
              title={t('products.assure.features.title')}
              subtitle={t('products.assure.features.subtitle')}
              subtitlecolor="text-[#0E4BC7]"
            />
          </div>
          <div className="w-full h-auto flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-5 gap-y-8 md:gap-y-8 lg:gap-12 mt-10 lg:mt-16">
            {localizedHealthCheck.map((data, index) => (
              <div key={index} className="w-full h-auto">
                <CardWithIcon
                  icon={data.icon}
                  title={data.title}
                  description={data.description}
                  subtitleClass={data.subtitleClass}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        data-aos="fade-up"
        className="relative w-full h-auto max-w-[1440px] mx-auto max-smallest:px-0 lg:px-8 mt-20"
        id="client"
      >
        <div className="w-full h-auto flex flex-col">
          <TitleAndSubCard
            title={t('products.shared.ourClient')}
            subtitle={t('products.shared.company')}
            subtitleColor="text-[#0E4BC7]"
          />
          <div className="mt-10 max-smallest:px-0 lg:px-12">
            <ClientCardFrameProduct clientLogos={clientLogos} />
          </div>
        </div>
      </section>
      <section
        data-aos="fade-up"
        className="relative w-full h-auto max-w-[1440px] mx-auto mt-20 md:mt-28 lg:mt-40"
        id="testimonial"
      >
        <div className="relative w-full flex flex-col justify-center items-center z-20 pt-20">
          <div className="w-full h-auto px-8">
            <TitleAndSubCard
              title={t('products.shared.testimonial')}
              subtitle={t('products.shared.company')}
              subtitleColor="text-[#0E4BC7]"
            />
          </div>
          <TestimonialCommentFrame Testimonials={localizedTestimonials} />
        </div>
      </section>
      <section data-aos="fade-up" className="relative w-full h-auto max-w-[1440px] mx-auto mt-20 lg:mt-20" id="faq">
        <div className="relative w-full z-30">
          <div className="relative w-full flex flex-col justify-center items-center z-20 pt-20">
            <div className="w-full h-auto px-8">
              <TitleAndSubCard
                title={t('products.shared.faq')}
                subtitle={t('products.shared.company')}
                subtitleColor="text-[#0E4BC7]"
              />
            </div>
          </div>
          <div className="w-full mx-auto mt-10 md:mt-10">
            <FaqFrame Faq={localizedFaq} opencolortext="text-[#0E4BC7]" />
          </div>
        </div>
      </section>
      <section
        data-aos="fade-up"
        className="relative w-full h-auto max-w-[1440px] mx-auto md:px-12 mt-20 lg:mt-40"
        id="download"
      >
        <div className="w-full h-auto md:max-w-6xl mx-auto">
          <DownloadFrame
            appname={t('products.assure.name')}
            title={t('products.assure.download.title')}
            description={t('products.assure.download.description')}
            img={DownloadImage}
          />
        </div>
      </section>
      <section
        data-aos="fade-up"
        className="relative w-full h-auto max-w-[1440px] mx-auto mt-20 lg:mt-40 px-8"
        id="bookdemo"
      >
        <DemoCtaCard
          title={t('products.assure.bookDemo')}
          text={t('products.assure.bookDemoText')}
          buttonLabel={t('products.assure.demoButton')}
        />
      </section>
    </div>
  )
}
