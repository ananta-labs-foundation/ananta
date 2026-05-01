/** Default browser tab title, Open Graph, and X site name—Ananta-first, not a single product line. */
export const siteName = 'Ananta Intelligence'

/**
 * Site-wide description for tab/social/RSS: the Ananta lab and mission.
 * Product routes (e.g. Atelier) set their own `metadata.description` per page.
 */
export const siteDescription =
  'Ananta is a product and research lab building personal intelligence for everybody.'

function getBaseUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL
  if (fromEnv) return fromEnv.replace(/\/$/, '')
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return 'http://localhost:3000'
}

export const baseUrl = getBaseUrl()

/** Served from `public/infinityLogo.png` — default Open Graph / X (Twitter) card image. */
export const defaultShareImagePath = '/infinityLogo.png' as const

export const defaultShareImageSize = {
  width: 1456,
  height: 816,
} as const
