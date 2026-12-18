import useMediaQuery from './useMediaQuery'

const queries = {
  'Window is wider than 900px': '(min-width: 900px)',
  'Screen is taller than it is wide': '(orientation: portrait)',
  'System uses dark mode': '(prefers-color-scheme: dark)',
  'System asks for less motion': '(prefers-reduced-motion: reduce)',
}

const Row = ({ label, query }) => {
  const matches = useMediaQuery(query)
  return <p>{`${label}: ${matches ? 'yes' : 'no'}`}</p>
}

const UseMediaQueryDemo = () =>
  Object.entries(queries).map(([label, query]) => <Row key={query} label={label} query={query} />)

export default UseMediaQueryDemo
