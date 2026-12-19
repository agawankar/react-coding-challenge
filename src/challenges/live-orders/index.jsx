import HtmlQuestion from '../../components/HtmlQuestion'
import { runPage, settle } from '../../lib/runPage'
import { html } from './solution'

// A clock that only moves when told to, so the checks do not have to wait
const start = async (doc) => {
  let now = 0
  let timers = []
  const setTimeout = (run, delay) => timers.push({ run, at: now + delay })

  const moveTo = async (time) => {
    for (;;) {
      const next = timers.filter(({ at }) => at <= time).sort((a, b) => a.at - b.at)[0]
      if (!next) break
      timers = timers.filter((timer) => timer !== next)
      now = next.at
      next.run()
      await settle()
    }
    now = time
  }

  runPage(doc, { setTimeout })
  await settle()
  return moveTo
}

const read = (doc) => ({
  orders: doc.querySelectorAll('li').length,
  highlighted: [...doc.querySelectorAll('.new')].map((item) => item.textContent.split(':')[0]),
})

const checks = [
  {
    name: 'Starts with five orders and no highlight',
    run: async (doc) => {
      await start(doc)
      return read(doc)
    },
    expected: { orders: 5, highlighted: [] },
  },
  {
    name: 'A new order arrives after five seconds',
    run: async (doc) => {
      const moveTo = await start(doc)
      await moveTo(4999)
      const before = read(doc)
      await moveTo(5000)
      return [before, read(doc)]
    },
    expected: [{ orders: 5, highlighted: [] }, { orders: 6, highlighted: ['Order 6'] }],
  },
  {
    name: 'The highlight lasts exactly five seconds',
    run: async (doc) => {
      const moveTo = await start(doc)
      await moveTo(9999)
      const before = read(doc)
      await moveTo(10000)
      return [before, read(doc)]
    },
    expected: [{ orders: 6, highlighted: ['Order 6'] }, { orders: 7, highlighted: ['Order 7'] }],
  },
]

const LiveOrders = () => (
  <HtmlQuestion
    question="A kitchen screen starts with five orders and looks for a new one every five seconds. Highlight each new order for five seconds, without reloading the page."
    html={html}
    height={420}
    checks={checks}
  />
)

export default LiveOrders
