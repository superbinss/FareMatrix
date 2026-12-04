# FareMatrix V7

Batangas public transportation fare estimation prototype. Based on the corrected V7 standalone version with the swap button on the right between the From and To fields.

## Deploy on GitHub Pages

1. Extract the ZIP and upload all files to the root of your GitHub repository.
2. Open **Settings → Pages**.
3. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the Pages URL once GitHub publishes it.

No build tools or dependencies are required. Keep all files in the same directory.

- `index.html` — page structure
- `style.css` — styles and responsive layout
- `data.js` — bundled transportation and route data
- `script.js` — application logic
- `.nojekyll` — static site configuration

Fare estimates, route data and limitations are unchanged from the supplied V7 version. The separate standalone HTML remains the local/offline version; this package is intended for static hosting.
