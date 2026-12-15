# net★ | Energia sostenible.

Static website for **net**, a four-ingredient endurance energy gel born in Santa Coloma de Queralt, Catalonia. Zero preservatives, zero waste. One reusable bottle holds 620 g of carbs (28 gels at 22 g each) for 15 EUR (0.54 EUR per gel). Launching in early 2027 with an early-access waitlist and gift discount. Ready for **GitHub Pages** with zero build step.

## Structure

- `index.html`: Editorial landing page (Catalan default with `CA / EN` toggle)
- `styles.css`: Brand design system (`#1A1B18` Tinta, `#233329` Xiprer, `#F5F2EB` Calcària, `#6D822B` Llima, `#64635C` Pedra)
- `app.js`: Video playback control, annual cost-per-gel and waste calculator (620 g carbs = 28 gels), early 2027 waitlist form (with optional Formspree `FORM_ENDPOINT`), and `CA / EN` localization
- `assets/video/rural-cycling.mp4`: Optimized 720p H.264 `faststart` rural cycling background video (CC BY 3.0)
- `assets/img/`: Product studio photograph, single-use gel waste comparison photograph, interior Catalonia road photograph, video poster frame, and SVG favicon
- `.nojekyll` & `.github/workflows/pages.yml`: Automatic GitHub Pages publishing

## Publish to GitHub Pages

1. Create a new repository on GitHub (e.g. `net-energia`).
2. Push this folder:
   ```bash
   cd /home/joebrew/Desktop/net-web
   git remote add origin git@github.com:<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In your repository on GitHub, open **Settings > Pages** and select **Source: GitHub Actions** (or **Deploy from a branch** > `main` / `/ (root)`).

## Credits

- Rural cycling hero footage excerpted from *The Most Beautiful Drone Footage From Our Cross Country Bicycle Tour* by Ryan Van Duzer ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Most_Beautiful_Drone_Footage_From_Our_Cross_Country_Bicycle_Tour.webm), CC BY 3.0).
