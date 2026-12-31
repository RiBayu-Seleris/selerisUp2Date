const PREVIEW_HOSTS = ['localhost', '127.0.0.1', 'selerisup2date.pages.dev']

const isPreviewHost = (host: string): boolean =>
  PREVIEW_HOSTS.includes(host) || host.endsWith('.selerisup2date.pages.dev')

export const IS_PREVIEW_HOST = typeof window !== 'undefined' && isPreviewHost(window.location.hostname)
