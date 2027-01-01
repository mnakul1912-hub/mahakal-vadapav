# Mahakal Vadapav – Live Catalogue Website

A responsive, premium-style static website based on the supplied Mahakal Vadapav shop banner. This first phase is catalogue-only: no cart, orders, customer login, payment or admin panel.

## Preview locally
- Open this folder in VS Code.
- Use the Live Server extension, or run `php -S localhost:8000` in this folder.
- Open `http://localhost:8000`.

## Edit products, images and prices
Open `assets/js/products.js`. Each product has:
- `name`: display name
- `category`: filter category
- `price`: price in rupees (number only)
- `description`: short description
- `emoji`: visual fallback if no image is provided
- `image`: image path, or empty string
- `tag`: optional label
- `active`: set false to hide the item

To add a photo:
1. Create `assets/images/products/`.
2. Copy your photo into that folder, e.g. `cheese-vadapav.jpg`.
3. Set the product's `image` to `assets/images/products/cheese-vadapav.jpg`.

Edit shop address and timings in `assets/js/site-config.js`.

Replace `assets/images/shop-banner.jpg` with a new banner if needed (keep the same filename).

## Deploy to Render (Static Site)
1. Create a GitHub repository and upload all files in this folder.
2. In Render, choose **New + → Static Site** and connect the repository.
3. Set Build Command to blank and Publish Directory to `.`.
4. Deploy. Render provides a public `onrender.com` URL.

The included `render.yaml` is an optional Blueprint configuration.

## Deploy to Firebase Hosting
Firebase Hosting is a separate static hosting option for the same files.
1. Install Node.js and Firebase CLI: `npm install -g firebase-tools`
2. In this project folder run `firebase login`.
3. Create a Firebase project in the Firebase Console.
4. Run `firebase init hosting`, choose the existing project, and set public directory to `.`. If asked to overwrite `firebase.json`, keep the supplied configuration.
5. Run `firebase deploy --only hosting`.

You can deploy the same catalogue to Render **or** Firebase Hosting. Firebase Hosting is not a PHP/MySQL server; this static catalogue does not need PHP or a database.

## Smoothness / 120Hz
The layout uses lightweight CSS effects and avoids heavy animation libraries. It is designed to feel smooth on capable 120Hz devices, but the actual frame rate depends on the customer's phone, display, browser and system load. A website cannot guarantee 120 FPS on every device.

## Before public launch
Replace sample product names/prices with the shop's actual menu, enter the real address and opening hours, and add genuine food photos. Test the site on a phone and desktop.
