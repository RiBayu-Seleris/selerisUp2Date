import type { ReactNode } from 'react'
import { Fragment } from 'react'
import WorkPhone from '@productComponents/WorkPhone'
import WorkLine from '@productComponents/WorkLine'
import { classNames } from '@/utils/classNames'

export interface WorkStep {
  image: string
  title: string
  description: string
}

export interface ApplicationWorkSliderProps {
  circleColor?: string
  textcolor?: string
  title?: string
  description?: string
  steps?: WorkStep[]
  growCard?: boolean
  descriptionClass?: string
  children?: ReactNode
}

export default function ApplicationWorkSlider({
  circleColor,
  textcolor,
  steps = [],
  growCard = false,
  descriptionClass = 'text-[10px] md:text-[14px] lg:text-[18px]',
  children,
}: ApplicationWorkSliderProps) {
  return (
    <div
      className={classNames(
        'relative flex flex-row w-full h-auto overflow-x-auto snap-x snap-mandatory scroll-pl-[15%] pl-[15%] pr-20 md:scroll-pl-[20%] md:pl-[50%] md:pr-20 xl:scroll-pl-0 xl:pl-[50%] xl:pr-[50%] hide-scrollbar',
        growCard ? 'pb-24 md:pb-28 lg:pb-32' : 'pb-8',
      )}
    >
      {steps.map((step, index) => (
        <Fragment key={index}>
          <WorkPhone image={step.image} />
          <WorkLine
            circleColor={circleColor}
            textcolor={textcolor}
            title={step.title}
            description={step.description}
            isLast={index === steps.length - 1}
            index={index}
            growCard={growCard}
            descriptionClass={descriptionClass}
          >
            {children}
          </WorkLine>
        </Fragment>
      ))}
    </div>
  )
}
