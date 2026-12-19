export const bugs = [
  {
    title: 'The counter stops at 1',
    broken: `useEffect(() => {
  const timer = setInterval(() => setCount(count + 1), 1000)
  return () => clearInterval(timer)
}, [])`,
    fixed: `useEffect(() => {
  const timer = setInterval(() => setCount((current) => current + 1), 1000)
  return () => clearInterval(timer)
}, [])`,
    why: 'The effect ran once, so it always sees the first count, 0. The function form gets the latest value.',
  },
  {
    title: 'Adding a todo shows nothing',
    broken: `const add = (todo) => {
  todos.push(todo)
  setTodos(todos)
}`,
    fixed: `const add = (todo) => {
  setTodos((current) => [...current, todo])
}`,
    why: 'It is still the same array, so React sees no change and skips the render. Give it a new one.',
  },
  {
    title: 'Text jumps to another row after a delete',
    broken: `{rows.map((row, index) => (
  <input key={index} defaultValue={row.name} />
))}`,
    fixed: `{rows.map((row) => (
  <input key={row.id} defaultValue={row.name} />
))}`,
    why: 'After a delete the indexes move up, so React matches rows with the wrong inputs. Use an id that stays with the row.',
  },
  {
    title: 'An old search replaces the new one',
    broken: `useEffect(() => {
  fetch('/api/search?q=' + query)
    .then((response) => response.json())
    .then(setResults)
}, [query])`,
    fixed: `useEffect(() => {
  const controller = new AbortController()
  fetch('/api/search?q=' + encodeURIComponent(query), { signal: controller.signal })
    .then((response) => response.json())
    .then(setResults)
    .catch((error) => {
      if (error.name !== 'AbortError') setError(error)
    })
  return () => controller.abort()
}, [query])`,
    why: 'Answers can arrive in any order. The cleanup cancels the old request when the query changes.',
  },
  {
    title: 'The page renders forever',
    broken: `const filters = { status: 'open' }

useEffect(() => {
  loadOrders(filters).then(setOrders)
}, [filters])`,
    fixed: `useEffect(() => {
  loadOrders({ status: 'open' }).then(setOrders)
}, [])`,
    why: 'Every render makes a new object, so the effect runs again, sets state and causes another render. Create the object inside the effect.',
  },
  {
    title: 'A needless effect',
    broken: `const [total, setTotal] = useState(0)

useEffect(() => {
  setTotal(items.reduce((sum, item) => sum + item.price, 0))
}, [items])`,
    fixed: `const total = items.reduce((sum, item) => sum + item.price, 0)`,
    why: 'The effect renders twice and shows the old total in between. Work it out during the render instead.',
  },
  {
    title: 'A lonely 0 on the page',
    broken: `{messages.length && <MessageList messages={messages} />}`,
    fixed: `{messages.length > 0 && <MessageList messages={messages} />}`,
    why: 'With no messages this gives 0, and React shows numbers. A comparison gives false, which shows nothing.',
  },
  {
    title: 'The input loses focus on every letter',
    broken: `const Form = () => {
  const [name, setName] = useState('')
  const Field = () => (
    <input value={name} onChange={(e) => setName(e.target.value)} />
  )
  return <Field />
}`,
    fixed: `const Field = ({ value, onChange }) => (
  <input value={value} onChange={(e) => onChange(e.target.value)} />
)

const Form = () => {
  const [name, setName] = useState('')
  return <Field value={name} onChange={setName} />
}`,
    why: 'Field is a new component on every render, so React removes the old input and adds another. Define components outside.',
  },
]
