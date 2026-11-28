# lowkiii — beatmaker portfolio
Static site (HTML/CSS/JS). No build step.

## Add to the portfolio
1. Drop photos into `assets/portfolio/` (jpg/png/webp, under ~300 KB each).
2. Run `python3 scripts/sync-portfolio.py` (rebuilds `portfolio.json`, keeps captions).
   Or edit `portfolio.json` by hand: `{"src":"assets/portfolio/x.jpg","caption":"..."}`.

## Add a beat
Put the mp3 + thumbnail in `assets/beats/` and add a line in `beats.json`
(`name, file, thumb, genre, bpm, key` — empty fields are hidden).

## Contact
Edit `CONFIG` at the top of `js/app.js` (WhatsApp number, Instagram link).

## Run locally
`python3 -m http.server 8000` then open http://localhost:8000

## GitHub
```
git init && git add . && git commit -m "lowkiii site"
git branch -M main
git remote add origin https://github.com/<you>/lowkiii-site.git
git push -u origin main
```
## Vercel
vercel.com → Add New → Project → Import the repo → Framework: **Other**, no build command, output dir blank → Deploy.
Every `git push` redeploys automatically.
