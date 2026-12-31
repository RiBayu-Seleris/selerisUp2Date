import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type UserScanProps = SVGProps<SVGSVGElement>

export default function UserScan(props: UserScanProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={classNames('w-full h-full', className)}
      viewBox="0 0 42 43"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path
        d={
          'M30.625 6.271H30.975C34.1092 6.271 35.6772 6.271 36.652 7.26716C37.625 8.26512 37.625 9.87046 37.625' +
          ' 13.0793V13.4377M30.625 36.7293H30.975C34.1092 36.7293 35.6772 36.7293 36.652 35.7332C37.625 34.7352' +
          ' 37.625 33.1299 37.625 29.921V29.5627M11.375 6.271H11.025C7.89075 6.271 6.32275 6.271 5.34975 7.26716' +
          'C4.375 8.26691 4.375 9.87225 4.375 13.0793V13.4377M11.375 36.7293H11.025C7.89075 36.7293 6.32275 36.7293' +
          ' 5.34975 35.7332C4.375 34.7352 4.375 33.1281 4.375 29.921V29.5627M12.6262 28.2816C13.454 27.0579 14.6562' +
          ' 26.0241 16.1297 25.2985C17.6519 24.5609 19.316 24.1814 21 24.1877C22.7167 24.1877 24.3967 24.5747 25.8702' +
          ' 25.2985C27.3437 26.0241 28.5477 27.0579 29.3737 28.2816'
        }
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d={
          'M21 20.6043C23.4162 20.6043 25.375 18.5989 25.375 16.1252C25.375 13.6514 23.4162 11.646 21 11.646C18.5838' +
          ' 11.646 16.625 13.6514 16.625 16.1252C16.625 18.5989 18.5838 20.6043 21 20.6043Z'
        }
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
