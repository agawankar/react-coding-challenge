import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { groupByCategory, challenges } from '../challenges/registry'
import Sidebar from '../components/Sidebar'

vi.mock('next/navigation', () => ({ useParams: () => ({ slug: 'snake' }) }))
vi.mock('next/link', () => ({
  default: ({ href, children, onClick }) => <a href={href} onClick={onClick}>{children}</a>,
}))

test('topics start closed and open on click', () => {
  render(<Sidebar open={false} onNavigate={() => {}} />)
  const topics = screen.getAllByRole('button')
  expect(topics).toHaveLength(groupByCategory(challenges).length)
  topics.forEach((topic) => expect(topic).toHaveAttribute('aria-expanded', 'false'))
  expect(screen.queryByRole('link', { name: 'Snake' })).toBeNull()

  const games = screen.getByRole('button', { name: 'Games' })
  fireEvent.click(games)
  expect(screen.getByRole('link', { name: 'Snake' })).toBeVisible()
  expect(screen.queryByRole('link', { name: 'Tabs' })).toBeNull()

  fireEvent.click(games)
  expect(screen.queryByRole('link', { name: 'Snake' })).toBeNull()
})

test('search shows matches from closed topics', () => {
  render(<Sidebar open={false} onNavigate={() => {}} />)
  const search = screen.getByRole('searchbox')
  fireEvent.change(search, { target: { value: 'snake' } })
  expect(screen.getByRole('link', { name: 'Snake' })).toBeVisible()

  fireEvent.change(search, { target: { value: '' } })
  expect(screen.queryByRole('link', { name: 'Snake' })).toBeNull()
})
