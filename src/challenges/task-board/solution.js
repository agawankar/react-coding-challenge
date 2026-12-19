export const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Team tasks</title>
    <style>
      body { margin: 0; padding: 16px; font-family: system-ui; }
      form { display: flex; flex-wrap: wrap; gap: 12px; }
      input, select { padding: 6px; font: inherit; }
      #board { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; }
      section { padding: 12px; background: #eef2f1; border-radius: 8px; }
      h2 { margin: 0 0 8px; font-size: 16px; }
      ul { margin: 0; padding-left: 18px; }
      .done { color: #555; text-decoration: line-through; }
    </style>
  </head>
  <body>
    <h1>Team tasks</h1>
    <form>
      <label>Search <input id="search" type="search"></label>
      <label>Status
        <select id="status">
          <option value="all">All</option>
          <option value="open">Open</option>
          <option value="done">Done</option>
        </select>
      </label>
    </form>
    <p id="total" role="status">Loading...</p>
    <div id="board"></div>

    <script>
      const search = document.getElementById('search')
      const status = document.getElementById('status')
      const total = document.getElementById('total')
      const board = document.getElementById('board')
      let tasks = []

      // Stands in for a server, so this works offline. With a real API:
      //   const response = await fetch(url)
      //   if (!response.ok) throw new Error(response.status)
      //   return response.json()
      // fetch does not fail on a 404 or 500, so the ok check matters.
      const getTasks = async () => [
        { id: 1, userId: 4, title: 'Book the venue', completed: true },
        { id: 2, userId: 7, title: 'Send invitations', completed: false },
        { id: 3, userId: 4, title: 'Order food', completed: false },
        { id: 4, userId: 9, title: 'Print badges', completed: false },
        { id: 5, userId: 7, title: 'Book a photographer', completed: true },
      ]

      const matches = (task) =>
        task.title.toLowerCase().includes(search.value.trim().toLowerCase()) &&
        (status.value === 'all' || task.completed === (status.value === 'done'))

      const createCard = (userId, userTasks) => {
        const card = document.createElement('section')
        const heading = document.createElement('h2')
        const list = document.createElement('ul')
        heading.textContent = 'User ' + userId
        userTasks.forEach((task) => {
          const item = document.createElement('li')
          // textContent, not innerHTML: the text comes from outside
          item.textContent = task.title
          if (task.completed) item.className = 'done'
          list.append(item)
        })
        card.append(heading, list)
        return card
      }

      const render = () => {
        const shown = tasks.filter(matches)
        const byUser = new Map()
        shown.forEach((task) => {
          byUser.set(task.userId, [...(byUser.get(task.userId) ?? []), task])
        })
        total.textContent = 'Showing ' + shown.length + ' of ' + tasks.length + ' tasks'
        board.replaceChildren(...[...byUser].map(([userId, list]) => createCard(userId, list)))
      }

      const start = async () => {
        try {
          tasks = await getTasks()
          render()
          search.addEventListener('input', render)
          status.addEventListener('change', render)
        } catch {
          total.textContent = 'Could not load the tasks'
        }
      }

      document.querySelector('form').addEventListener('submit', (event) => event.preventDefault())
      start()
    </script>
  </body>
</html>
`
