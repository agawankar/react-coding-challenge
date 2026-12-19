import { challenges } from '../challenges/registry'
import { SITE_URL, getChallengeUrl } from '../lib/site'

// Needed for a static export
export const dynamic = 'force-static'

const sitemap = () => [{ url: SITE_URL }, ...challenges.map(({ slug }) => ({ url: getChallengeUrl(slug) }))]

export default sitemap
