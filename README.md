# OncoDose — Oncology Dose Calculator

A responsive, static website prototype with:
- Mosteller BSA calculator
- Calvert carboplatin dose calculator
- Protocol-entered doxorubicin dose arithmetic
- Cockcroft–Gault creatinine clearance estimate
- Devine IBW and adjusted body weight

## Run locally
Open `index.html` in a modern browser. No build tools or server are required.

## Free hosting with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a new **public** repository, e.g. `oncodose`.
3. Upload `index.html`, `styles.css`, and `app.js` to the repository root.
4. Open repository **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish; use the URL shown in the Pages settings.

Alternative: Netlify Drop can publish the folder by dragging it into the Netlify deploy area. Check current free-tier terms before publishing.

## Important clinical limitations
This is an educational arithmetic prototype, not a validated medical device or prescribing tool. It does not select chemotherapy regimens, target AUC, GFR methods, weight selection, dose caps, rounding rules, dose modifications, or cumulative anthracycline limits. The Cockcroft–Gault equation uses serum creatinine in mg/dL and a conventional 0.85 female coefficient. Confirm local policy, current product information, protocol-specific rules and calculations independently with qualified oncology staff before any clinical use. Do not enter identifiable patient information; this prototype does not store data.
