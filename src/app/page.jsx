import Link from 'next/link'
import { challenges, groupByCategory } from '../challenges/registry'

const HomePage = () => (
  <div className="shell-page">
    <h1>React Coding Challenge</h1>
    <p className="shell-lead">
      {challenges.length} small React and JavaScript challenges. Pick one to try it and read its solution.
    </p>
    {groupByCategory(challenges).map(({ category, items }) => (
      <section key={category} className="shell-home-group">
        <h2>{category}</h2>
        <ul>
          {items.map(({ slug, title, description }) => (
            <li key={slug}>
              <Link href={`/challenges/${slug}`} prefetch={false}>
                <strong>{title}</strong>
                <span>{description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
)

export default HomePage
