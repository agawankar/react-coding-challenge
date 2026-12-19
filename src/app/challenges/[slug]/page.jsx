import { challenges, findChallenge } from '../../../challenges/registry'
import ChallengeView from '../../../components/ChallengeView'
import { readSources } from '../../../lib/readSources'
import { getChallengeUrl } from '../../../lib/site'

const SOURCES = {
  Games: 'OpenAI',
  HTML: 'Common interview topics',
  'Interview Practice': 'Common interview topics and preparation notes',
}
const DEFAULT_SOURCE = 'Google Search / Social media (LinkedIn)'

// For page titles. Everything else is a React question.
const LANGUAGES = {
  HTML: 'HTML',
  'JavaScript Questions': 'JavaScript',
  'Interview Practice': 'Frontend',
}

// Only the challenges in the registry get a page
export const dynamicParams = false
export const generateStaticParams = () => challenges.map(({ slug }) => ({ slug }))

export const generateMetadata = async ({ params }) => {
  const { slug, title, category, description } = findChallenge((await params).slug)
  const language = LANGUAGES[category] ?? 'React'
  const url = getChallengeUrl(slug)

  return {
    title: `${title} - ${language} Interview Question with Solution`,
    description: `${description} ${language} interview question with a live demo and full source code.`,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, siteName: 'React Coding Challenge' },
  }
}

const ChallengePage = async ({ params }) => {
  const { slug } = await params
  const { title, category, description } = findChallenge(slug)

  return (
    <div className="shell-page">
      <p className="shell-category">{category}</p>
      <h1>{title}</h1>
      <p className="shell-lead">{description}</p>
      <ChallengeView
        key={slug}
        slug={slug}
        files={await readSources(slug)}
        credit={`Source: ${SOURCES[category] ?? DEFAULT_SOURCE}`}
      />
    </div>
  )
}

export default ChallengePage
