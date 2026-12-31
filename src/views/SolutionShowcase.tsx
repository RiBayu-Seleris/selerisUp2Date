import { lazy, Suspense } from 'react'
import type { HTMLAttributes } from 'react'
import { useParams } from 'react-router'
import SolutionAsk from '@/components/Solutions/SolutionAsk'
import SolutionBenefits from '@/components/Solutions/SolutionBenefits'
import SolutionCta from '@/components/Solutions/SolutionCta'
import SolutionGlobe from '@/components/Solutions/SolutionGlobe'
import SolutionHero from '@/components/Solutions/SolutionHero'
import SolutionKeyFeatures from '@/components/Solutions/SolutionKeyFeatures'
import SolutionOverview from '@/components/Solutions/SolutionOverview'
import { SolutionLists } from '@/Data/SolutionLists'
import { SOLUTION_SHOWCASES } from '@/Data/SolutionShowcases'
import { classNames } from '@/utils/classNames'

const LegacySolution = lazy(() => import('@/views/Solutions'))

export interface SolutionShowcaseProps extends HTMLAttributes<HTMLDivElement> {}

export default function SolutionShowcase(props: SolutionShowcaseProps) {
  const { className, ...attributes } = props
  const { slug } = useParams()
  const showcase = slug ? SOLUTION_SHOWCASES[slug] : undefined

  if (!slug || !showcase) {
    return (
      <Suspense fallback={null}>
        <LegacySolution className={className} {...attributes} />
      </Suspense>
    )
  }

  const stats = SolutionLists.find((solution) => solution.slug === slug)?.overview.stats ?? []

  return (
    <div
      key={slug}
      className={classNames('dark:bg-[#17181A] w-full h-auto flex flex-col gap-y-10', className)}
      {...attributes}
    >
      <SolutionHero slug={slug} />
      <div className="w-full h-auto flex flex-col gap-y-10">
        <SolutionAsk slug={slug} />
        <SolutionOverview slug={slug} stats={stats} dashboard={showcase.dashboard} />
        <SolutionKeyFeatures slug={slug} features={showcase.keyFeatures} />
        <SolutionGlobe slug={slug} mode={showcase.globe.mode} featureCount={showcase.globe.featureCount} />
        <SolutionBenefits slug={slug} scenes={showcase.benefitScenes} />
        <SolutionCta slug={slug} />
      </div>
    </div>
  )
}
