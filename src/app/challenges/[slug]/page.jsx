import { challenges, findChallenge } from '../../../challenges/registry'
import ChallengeView from '../../../components/ChallengeView'
import { readSources } from '../../../lib/readSources'

const SOURCES = {
  Games: 'OpenAI',
  HTML: 'Common interview topics',
  'Interview Practice': 'Inspired by interview preparation notes',
}
const DEFAULT_SOURCE = 'Google Search / Social media (LinkedIn)'

// Only the challenges in the registry get a page
export const dynamicParams = false
export const generateStaticParams = () => challenges.map(({ slug }) => ({ slug }))

export const generateMetadata = async ({ params }) => {
  const { title, description } = findChallenge((await params).slug)
  return { title, description }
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
