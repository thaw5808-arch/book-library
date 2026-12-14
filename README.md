# Book Library

A React + Vite catalog built in JavaScript. Each `BookCard` receives its title, author, genre, availability, and fixed book URL as five props.

## Run locally

Use Node.js 24. From this folder, run these commands and open the local URL printed by Vite.

```sh
npm ci
npm run dev
```

Run `npm run build` to produce the static site in `dist/`. Run `npm run preview` to serve that build locally.

| Example browser URL | Expected result |
| --- | --- |
| `/#/` | Welcome page with a catalog link |
| `/#/books` | All four book cards |
| `/#/books?genre=fiction` | Selected genre: fiction, above all four cards |
| `/#/books?genre=science` | Selected genre: science, above all four cards |
| `/#/books/BK02` | Detail page showing Book ID: BK02 |

React Router's `HashRouter` keeps the client-side route after the `#`. The catalog reads the genre with `useSearchParams()`. The nested book detail route reads the ID with `useParams()`.

## Deploy to GitHub Pages

1. Push the contents of this folder to the `main` branch at the root of your GitHub repository. Include the `.github/workflows/deploy.yml` file. The `.gitignore` excludes dependency and build directories.
2. In the repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. In **Actions → Deploy Book Library to GitHub Pages**, select **Run workflow** if a deployment has not already succeeded.
4. Open the Pages URL from the successful run. Submit the GitHub link and the source ZIP as required by the assignment.
