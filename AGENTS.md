# Project Rules

- Work on ONE small task at a time. Never generate the whole app at once.
- For every task: inspect relevant files, explain the approach, list the files to
  change, WAIT for my approval, implement the smallest safe change, then explain
  how to run and test it.
- Do not modify unrelated files. Do not add dependencies without explaining why.
- Do not invent package names, methods, routes or config keys.
- Never write real secrets. Keep only variable names in .env.example. Never commit .env.
- Build and test the frontend with mock data before connecting the database.
- The server must calculate prices and totals from trusted product data.
  Validate all input on the backend.
- Mock payment and delivery only. No real card data.
- Do not claim a test passed unless you actually ran it. Show real output.
- Do not claim a package.json script exists without checking it.
- After each task, summarize what changed, why, and which files changed.