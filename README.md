# React Coding Challenge

90 small React and JavaScript challenges with solutions, for practising the kind of problem asked in machine coding interviews. Choose one in the sidebar to try it, then open the Code tab to read how it works.

The challenges cover UI components, forms, data and lists, custom hooks, JavaScript questions, games and small apps. Each one is self-contained, uses plain inline styles and works offline.

## Where the challenges come from

The topics are common front-end interview exercises. Some were chosen because candidates mention them in public interview reports on sites such as Glassdoor, LinkedIn, Medium and Naukri. Those reports are personal accounts, not official question lists, and this project is not connected to any company.

Only the topics come from there. The wording, solutions, sample data and this site were written with the help of AI tools. If you spot a mistake, please open an issue.

## Run it

Requires Node.js 20.19 or later.

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `out` |
| `npm test` | Run the tests |
| `npm run lint` | Check the code with ESLint |

## Structure

```
src/
  app/             Next.js routes, layout and global styles
  components/      Sidebar, preview and source viewer
  lib/             Reads challenge source files at build time
  challenges/
    registry.js    Title, category and description of every challenge
    <slug>/        One self-contained challenge
  test/            Tests
```

## Add a challenge

1. Create `src/challenges/<slug>/index.jsx` with a default export.
2. Style it with a `styles` object at the bottom of the component. For a JavaScript question, put the answer in `solution.js` and pass a list of checks to `TestCases`.
3. Add it to the catalog in `src/challenges/registry.js`.

The sidebar, home page, route and Code tab pick it up from there.

## Contributing

Open a pull request. Changes are only merged after the owner has reviewed them.

## Deployment

`.github/workflows/deploy.yml` lints, tests, builds and publishes the site to GitHub Pages on every push to `main`.
