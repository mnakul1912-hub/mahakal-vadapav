# Mahakal Vadapav — Render-ready static website

## Deploy on Render
Render Static Sites deploy from a Git repository; do not upload this ZIP directly as a ZIP archive.
1. Extract this ZIP.
2. Upload the **contents** of the extracted folder to the root of your GitHub repository.
3. In Render, create or update a Static Site connected to that repository.
4. Set **Root Directory** to blank, **Build Command** to blank, and **Publish Directory** to `.`.
5. Deploy the latest commit.

The repository root must contain `index.html` and the `assets` folder.

## Edit products
Open `assets/js/products.js` and change product names, prices, descriptions and icons.

## Edit shop details
Open `assets/js/site-config.js` and update the shop address, Google Maps link and opening hours.

This starter uses CSS/emoji illustrations for the food visuals. Replace them with your own shop/product photographs in a later update if desired.
