import Link from 'next/link'

const NotFound = () => (
  <div className="shell-page">
    <h1>Page not found</h1>
    <p className="shell-lead">
      There is nothing at this address. <Link href="/">See all challenges</Link>
    </p>
  </div>
)

export default NotFound
