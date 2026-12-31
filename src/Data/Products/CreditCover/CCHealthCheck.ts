export interface HealthCheckItem {
  icon: string
  subtitleClass?: string
}

export const ccHealthCheck: HealthCheckItem[] = [
  {
    icon: new URL('@/assets/icons/credit-cover/risk.svg', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/icons/credit-cover/speed.svg', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/icons/credit-cover/compliance.svg', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/icons/credit-cover/accuracy.svg', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/icons/credit-cover/integration.svg', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/icons/credit-cover/scale.svg', import.meta.url).href,
  },
]
