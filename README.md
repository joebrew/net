# net. — Energia sostenible.

Static website for **net.**, the minimalist endurance energy gel born in Santa Coloma de Queralt, Catalonia. Built directly from the brand identity system (`net.pdf`) and ready for **GitHub Pages** with zero build step.

## Structure

- `index.html` — Semantic editorial landing page (Catalan default with `CA / EN` toggle)
- `styles.css` — Brand design system (`#1A1B18` Tinta, `#233329` Xiprer, `#F5F2EB` Calcària, `#6D822B` Llima, `#64635C` Pedra)
- `app.js` — Video playback control, annual cost/sachet calculator, `CA / EN` localization, and Lot 01 reservation form
- `assets/video/rural-cycling.mp4` — Optimized 720p H.264 `faststart` rural cycling background video (CC BY 3.0)
- `assets/img/` — Product studio photograph, interior Catalonia editorial road photograph, video poster frame, and SVG favicon
- `.nojekyll` & `.github/workflows/pages.yml` — Ready for automatic GitHub Pages publishing

## Publish to GitHub Pages

1. Create a new repository on GitHub (e.g., `net-energia`).
2. Push this folder:
   ```bash
   cd /home/joebrew/Desktop/net-web
   git remote add origin git@github.com:<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In your repository on GitHub, go to **Settings → Pages**:
   - Either select **Source: GitHub Actions** (uses `.github/workflows/pages.yml` automatically), or
   - Select **Source: Deploy from a branch** → `main` / `/ (root)`.

## Connect Live Lot 01 Form Submissions

In `app.js`, set `FORM_ENDPOINT` to a [Formspree](https://formspree.io) or Basin URL to receive reservation requests directly by email.

## Credits

- Rural cycling hero footage excerpted from *The Most Beautiful Drone Footage From Our Cross Country Bicycle Tour* by Ryan Van Duzer ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Most_Beautiful_Drone_Footage_From_Our_Cross_Country_Bicycle_Tour.webm), CC BY 3.0).
