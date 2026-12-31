import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'

export interface CertCardProps extends ComponentPropsWithRef<'div'> {
  divImageBefore?: string
  divImageAfter?: string
  imageCertLogo?: string
  TitleBefore?: string
  subtitleBefore?: string
  subsubtitleBefore?: string
  textPosition?: string
  TitleAfter?: string
  CertNumber?: string
  BodyText?: string
}

export default function CertCard(props: CertCardProps) {
  const {
    divImageBefore: _divImageBefore,
    divImageAfter: _divImageAfter,
    imageCertLogo,
    TitleBefore,
    subtitleBefore,
    subsubtitleBefore: _subsubtitleBefore,
    textPosition: _textPosition,
    TitleAfter,
    CertNumber,
    BodyText,
    className,
    ...attributes
  } = props

  return (
    <div
      className={classNames('snap-center shrink-0 relative w-[335px] h-[419px] group cursor-grab', className)}
      {...attributes}
    >
      <div
        className={classNames(
          'absolute top-0 left-0 z-0 flex flex-col w-full h-full bg-cover bg-center bg-no-repeat',
          'bg-centerCertBefore dark:bg-centerCertDarkBefore',
        )}
      >
        <div className="flex flex-col w-full h-auto mt-20">
          <div className="flex w-[180px] h-[150px] justify-center mx-auto">
            <img
              src={`/assets/images/certificate-icon/${imageCertLogo}`}
              alt="Cert Logo"
              className="w-full h-full object-contain object-center"
            />
          </div>
          <div className="flex flex-col w-full justify-center mt-6 px-10 text-center">
            <p className="text-[20px] id:text-[17px] font-normal text-[#195279] dark:text-[#FAFAFAFA]">{TitleBefore}</p>
            <p className="text-[16px] font-normal text-[#195279] dark:text-[#FAFAFAFA] leading-normal">
              {subtitleBefore}
            </p>
          </div>
        </div>
      </div>

      <div
        className={classNames(
          'absolute top-0 left-0 z-0 flex flex-col w-full h-full bg-cover bg-no-repeat bg-center',
          'opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out',
          'bg-centerCertAfter dark:bg-centerCertDarkAfter',
        )}
      >
        <div
          className={classNames(
            'flex flex-col w-full h-full text-white dark:text-[#3D3434]',
            'px-6 xl:px-10 pt-12 gap-y-2 text-center',
          )}
        >
          <p className="text-[19px] h-[50px] flex items-center justify-center font-semibold leading-tight">
            {TitleAfter}
          </p>
          <p className="text-[16px] h-[60px] flex items-start justify-center font-normal whitespace-pre-line">
            {CertNumber}
          </p>
          <p className="text-[12px]">{BodyText}</p>
        </div>
      </div>
    </div>
  )
}
