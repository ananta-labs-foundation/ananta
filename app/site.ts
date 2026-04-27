export const siteName = 'Ananta Intelligence Lab'

export const siteDescription =
  'Product and research lab building the next generation of AI-powered tools.'

function getBaseUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL
  if (fromEnv) return fromEnv.replace(/\/$/, '')
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return 'http://localhost:3000'
}

export const baseUrl = getBaseUrl()
