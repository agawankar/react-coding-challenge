export const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Live orders</title>
    <style>
      body { margin: 0; padding: 16px; font-family: system-ui; }
      ul { margin: 0; padding: 0; list-style: none; }
      li { padding: 8px 12px; border-bottom: 1px solid #ccc; }
      .new { background: #fff1b8; }
    </style>
  </head>
  <body>
    <h1>Kitchen orders</h1>
    <p id="message" role="status"></p>
    <ul id="orders"></ul>

    <script>
      const SECONDS = 1000
      const MENU = ['Masala dosa', 'Veg thali', 'Pav bhaji', 'Idli', 'Biryani']
      const list = document.getElementById('orders')
      const message = document.getElementById('message')
      let loaded = 0

      // Stands in for a server: skip is how many orders we already have
      const getOrders = async (skip, limit) =>
        Array.from({ length: limit }, (_, index) => {
          const id = skip + index + 1
          return { id, dish: MENU[id % MENU.length] }
        })

      const addOrder = (order, isNew) => {
        const item = document.createElement('li')
        item.textContent = 'Order ' + order.id + ': ' + order.dish
        list.prepend(item)
        if (!isNew) return
        item.className = 'new'
        // Each order has its own timer, so one never clears another early
        setTimeout(() => item.classList.remove('new'), 5 * SECONDS)
      }

      const load = async (limit, isNew) => {
        try {
          const orders = await getOrders(loaded, limit)
          orders.forEach((order) => addOrder(order, isNew))
          loaded += orders.length
          message.textContent = ''
        } catch {
          message.textContent = 'Connection lost. Trying again...'
        }
        // Set after the answer arrives, not with setInterval. A slow request
        // would overlap the next one and add the same orders twice.
        // Until the first orders have loaded, ask for those again.
        setTimeout(() => (loaded ? load(1, true) : load(5, false)), 5 * SECONDS)
      }

      load(5, false)
    </script>
  </body>
</html>
`
