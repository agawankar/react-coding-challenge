export const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Growing tomatoes | Balcony Garden</title>
    <style>
      body { margin: 0; padding: 16px; font-family: system-ui; line-height: 1.5; }
      nav ul { display: flex; gap: 16px; padding: 0; list-style: none; }
    </style>
  </head>
  <body>
    <header>
      <p>Balcony Garden</p>
      <!-- A label, because a page can have more than one nav -->
      <nav aria-label="Main">
        <ul>
          <li><a href="#article" aria-current="page">Articles</a></li>
          <li><a href="#related">Related</a></li>
        </ul>
      </nav>
    </header>

    <!-- One main per page. Screen readers can jump straight to it. -->
    <main>
      <!-- article: would still make sense on its own, such as in a feed -->
      <article id="article">
        <h1>Growing tomatoes in pots</h1>
        <p>Published on <time datetime="2026-03-14">14 March 2026</time></p>

        <section aria-labelledby="soil">
          <h2 id="soil">Choose the soil</h2>
          <p>Use a light mix that drains well.</p>
        </section>

        <section aria-labelledby="water">
          <h2 id="water">Water every morning</h2>
          <p>Keep the soil damp, but not wet.</p>
        </section>
      </article>

      <aside id="related" aria-label="Related articles">
        <p>Read next: growing chillies</p>
      </aside>
    </main>

    <footer>
      <small>Balcony Garden, 2026</small>
    </footer>
  </body>
</html>
`
