# React Coding Challenge

126 small React, JavaScript and HTML interview questions with solutions, for practising machine coding and front-end interviews.

**[Open the live site](https://agawankar.github.io/react-coding-challenge/)**

Choose one in the sidebar to try it, then open the Code tab to read how it works.

The challenges cover UI components, forms, data and lists, custom hooks, HTML, JavaScript questions, interview practice, games and small apps. Each one is self-contained and uses plain inline styles. Most work offline; the few that load live data are listed under [Free API](#free-api).

## Where the challenges come from

The topics are common front-end interview exercises. Some were chosen because candidates mention them in public interview reports on sites such as Glassdoor, LinkedIn, Medium and Naukri. Those reports are personal accounts, not official question lists, and this project is not connected to any company.

Only the topics come from there. The wording, solutions, sample data and this site were written with the help of AI tools. If you spot a mistake, please open an issue.

## Free API

Paginated List and Searchable List load their data from [DummyJSON](https://dummyjson.com), a free API with made-up data. It needs no account or key for these requests, but it does need an internet connection.

The other challenges use sample data from this repository. To practise with a real request, these addresses are useful:

| Data | Address |
| --- | --- |
| Users | `https://dummyjson.com/users?limit=10&skip=0` |
| Todos | `https://dummyjson.com/todos?limit=10&skip=0` |
| Comments | `https://dummyjson.com/comments?limit=5` |
| Comments on a post | `https://dummyjson.com/posts/1/comments?limit=3` |
| Product search | `https://dummyjson.com/products/search?q=phone` |

`limit` sets how many items to return and `skip` how many to pass over, which is enough to build pagination. DummyJSON is a separate project and is not connected to this one.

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
2. Style it with a `styles` object at the bottom of the component. For a JavaScript question, put the answer in `solution.js` and pass a list of checks to `TestCases`. For an HTML question, export the page as `html` from `solution.js` and use `HtmlQuestion`.
3. Add it to the catalog in `src/challenges/registry.js`.

The sidebar, home page, route and Code tab pick it up from there.

## Contributing

Open a pull request. Changes are only merged after the owner has reviewed them.

## Deployment

`.github/workflows/deploy.yml` lints, tests, builds and publishes the site to GitHub Pages on every push to `main`.
