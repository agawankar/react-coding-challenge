import Link from 'next/link'
import { challenges, groupByCategory } from '../challenges/registry'

const HomePage = () => (
  <div className="shell-page">
    <h1>React Coding Challenge</h1>
    <p className="shell-lead">
      {challenges.length} small React, JavaScript and HTML challenges. Pick one to try it and read its solution.
    </p>
    {groupByCategory(challenges).map(({ category, items }) => (
      <details key={category} className="shell-home-group">
        <summary>
          <h2>{category}</h2>
          <span>{items.length}</span>
        </summary>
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
      </details>
    ))}
  </div>
)

export default HomePage
