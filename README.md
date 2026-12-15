# net | Energia sostenible.

Static website for **net**, a four-ingredient endurance energy gel born in Santa Coloma de Queralt, Catalonia, for cyclists, runners, trail runners, and triathletes. Zero preservatives, zero waste. Only 0.99 EUR per 100 g of carbs (0.22 EUR per 22 g gel; 6.14 EUR per 620 g reusable bottle / 28 gels). Launching in early 2027 with an early-access waitlist and gift discount.

Live URL: `https://netenergia.net/` (GitHub Pages for `joebrew/net`)

## Structure

- `index.html`: Landing page (Catalan default with `CA / EN` toggle)
- `styles.css`: Brand design system (`#1A1B18` Tinta, `#233329` Xiprer, `#F5F2EB` Calcària, `#6D822B` Llima, `#64635C` Pedra)
- `app.js`: Video playback control, annual cost/waste calculator (0.99 EUR / 100 g carbs, 22 g/gel), early 2027 waitlist form (with optional Formspree `FORM_ENDPOINT`), and `CA / EN` localization
- `assets/video/rural-cycling.mp4`: Optimized 720p H.264 `faststart` rural cycling background video (CC BY 3.0)
- `assets/img/`: Clean product studio photograph, empty crumpled multi-brand gel waste comparison photograph, interior Catalonia road photograph, video poster frame, and SVG favicon
- `.nojekyll` & `.github/workflows/pages.yml`: Automatic GitHub Pages publishing

## Publish to GitHub Pages (`joebrew/net`)

1. Create an empty repository named `net` at `https://github.com/new?name=net` under `joebrew`.
2. Push this repository (remote `origin` is already set to `git@github.com:joebrew/net.git`):
   ```bash
   cd /home/joebrew/Desktop/net-web
   git push -u origin main
   ```
3. In `https://github.com/joebrew/net/settings/pages`, select **Source: GitHub Actions** (or **Deploy from a branch** > `main` / `/ (root)`).

## Credits

- Rural cycling hero footage excerpted from *The Most Beautiful Drone Footage From Our Cross Country Bicycle Tour* by Ryan Van Duzer ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Most_Beautiful_Drone_Footage_From_Our_Cross_Country_Bicycle_Tour.webm), CC BY 3.0).
