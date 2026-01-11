# Rest Countries Explorer

A small single-page app that lists countries and lets users search by name, country code, capital, and continent.

Built with: HTML, CSS (Bootstrap + custom), JavaScript.

How to run locally:

1. Install Live Server in VS Code or run a simple HTTP server from the project folder:

```powershell
python -m http.server 8000
# or
npx http-server
```

2. Open `http://localhost:8000` or the Live Server URL.

Notes:
- The app reads `countries.json`. You can generate/update it using `node fetch_countries.js`.
- To enable GitHub hosting, create a repo on GitHub and push this project.
