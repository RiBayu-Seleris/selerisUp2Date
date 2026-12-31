import DownloadStore from '@productComponents/DownloadStore'
import { useI18n } from '@/i18n'

export interface DownloadFrameProps {
  appname?: string
  title?: string
  description?: string
  img?: string
}

export default function DownloadFrame({ appname, title = '', description, img }: DownloadFrameProps) {
  const { t } = useI18n()
  return (
    <div className="w-full h-auto flex flex-col-reverse md:flex-row justify-between gap-x-20">
      <div className="w-full h-auto flex flex-col justify-center items-center px-8 md:pl-0 gap-y-6 md:gap-y-8 mt-10">
        <div className="w-full h-auto">
          {title ? (
            <p className="text-[#2E504E] text-[23px] md:text-[30px] lg:text-[36px] font-[500] leading-tight text-center md:text-left">
              {title}
            </p>
          ) : (
            <p className="text-[#2E504E] text-[23px] md:text-[37px] lg:text-[47px] font-[500] leading-tight text-center md:text-left">
              {t('products.shared.download')} <br className="hidden md:block" /> {appname}
            </p>
          )}
        </div>
        <div className="w-full h-auto">
          <p className="text-[#535862] text-[12px] md:text-[14px] lg:text-[19px] font-[400] text-center md:text-left">
            {description}
          </p>
        </div>
        <div className="w-full h-auto">
          <DownloadStore />
        </div>
      </div>
      <div className="w-full h-auto">
        <figure className="w-auto max-w-max mx-auto h-auto flex">
          <img
            src={img}
            alt=""
            className="w-full h-[250px] md:h-[400px] lg:h-[500px] xl:h-auto object-contain drop-shadow-[-5px_8px_5px_rgba(0,0,0,0.15)] md:drop-shadow-[-20px_10px_10px_rgba(0,0,0,0.25)]"
          />
        </figure>
      </div>
    </div>
  )
}
