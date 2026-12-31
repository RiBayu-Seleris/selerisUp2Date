import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

interface DarkDescCardTeamProps extends SVGProps<SVGSVGElement> {
  svgClass?: string
}

export default function DarkDescCardTeam(props: DarkDescCardTeamProps) {
  const { svgClass, className, ...attributes } = props

  return (
    <svg
      className={classNames(svgClass, className)}
      viewBox="0 0 330 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <foreignObject x="-9.9" y="-9.82676" width="349.8" height="131.715">
        <div
          {...{ xmlns: 'http://www.w3.org/1999/xhtml' }}
          style={{
            backdropFilter: 'blur(4.95px)',
            clipPath: 'url(#bgblur_0_337_6639_clip_path)',
            height: '100%',
            width: '100%',
          }}
        />
      </foreignObject>
      <path
        data-figma-bg-blur-radius="9.9"
        d={
          'M0 12.0733V99.9878C0 106.622 5.38362 111.998 12.0181 111.988L318.018 111.526C324.638 111.516 330 106.147' +
          ' 330 99.5264V32.4766C330 25.8492 324.627 20.4766 318 20.4766H149.741C145.987 20.4766 142.449 18.7197' +
          ' 140.181 15.7287L131.907 4.82116C129.638 1.83014 126.1 0.0732422 122.346 0.0732422H12C5.37258 0.0732422 0' +
          ' 5.44584 0 12.0733Z'
        }
        fill="#565656"
        fillOpacity="0.4"
      />
      <defs>
        <clipPath id="bgblur_0_337_6639_clip_path" transform="translate(9.9 9.82676)">
          <path
            d={
              'M0 12.0733V99.9878C0 106.622 5.38362 111.998 12.0181 111.988L318.018 111.526C324.638 111.516 330' +
              ' 106.147 330 99.5264V32.4766C330 25.8492 324.627 20.4766 318 20.4766H149.741C145.987 20.4766 142.449' +
              ' 18.7197 140.181 15.7287L131.907 4.82116C129.638 1.83014 126.1 0.0732422 122.346 0.0732422H12C5.37258' +
              ' 0.0732422 0 5.44584 0 12.0733Z'
            }
          />
        </clipPath>
      </defs>
    </svg>
  )
}
