# alimdabdoub.com

My portfolio. Plain HTML, CSS and JavaScript, no build step. Pushing to `main` deploys to S3 and CloudFront (see `.github/workflows/deploy.yml`).

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Page structure, intro, experience, about, contact |
| `data/projects.js` | **Every project on the site.** Edit this to add or change projects |
| `css/style.css` | All styling, including dark mode |
| `js/main.js` | Draws the projects from the data file, theme toggle |
| `img/projects/` | Project screenshots |
| `adabdoub.pdf` | Résumé linked from the site |

## Add a project

1. Open `data/projects.js`.
2. Copy one of the entries and paste it where you want it to show up (order in the file = order on the page).
3. Edit the text. Set `featured: true` for a big card with a cover, or `false` for a row in the lists underneath. For those, `group: "apps"` puts it under "Apps and sites", anything else goes under "Projects".
4. Optional: put a screenshot in `img/projects/` (about 1600px wide, 16:10) and set `cover.image` to its path. Without an image, the cover is a solid color with big text (`cover.bg`, `cover.fg`, `cover.text`).
5. Open `index.html` in a browser to check it, then push.

Projects with `hidden: true` stay in the file but don't show on the site, which is useful for drafts.

## Preview locally

Open `index.html` directly, or run `python3 -m http.server` in this folder and go to http://localhost:8000.
