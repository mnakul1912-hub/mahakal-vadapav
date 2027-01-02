# Mahakal Vadapav — upgraded static website

## Included
- Responsive desktop and mobile website
- Original shop banner supplied by the owner
- Four Vadapav items with exact menu names and prices
- Four Campa drink cards with the supplied prices
- Smooth reveal animations, floating hero food, hover transitions, mobile navigation, WhatsApp button and back-to-top control
- No ordering system, login, payment or backend

## Deploy to the existing Render Static Site
1. Download and extract this ZIP.
2. Open the existing GitHub repository connected to Render.
3. Upload the **contents** of this folder into the repository folder `mahakal-vadapav-render-ready` (the folder currently configured as Render Root Directory).
4. Replace `index.html` and the `assets` folder with these new versions. Keep `render.yaml` / repository configuration files if they exist outside this folder.
5. Commit changes.
6. Render should automatically deploy. If not, choose Manual Deploy → Deploy latest commit.

Render settings:
- Root Directory: `mahakal-vadapav-render-ready`
- Build Command: blank
- Publish Directory: `.`

## Menu prices
Vadapav:
- Classic Vada Pav — ₹20
- Butter Vada Pav — ₹30
- Cheese Vada Pav — ₹40
- Cheese Butter Masala Vada Pav — ₹50

Campa:
- Campa Cola — ₹10 / ₹20
- Campa Lemon — ₹10 / ₹20
- Campa Orange — ₹10 / ₹20
- Campa Jeera — ₹10

The Campa bottle photos are displayed from retailer-hosted product image URLs and require an internet connection. If a retailer changes or blocks its image URL, replace the relevant `src` in `index.html` with a locally stored image you have permission to use.

Image source references used for Campa bottle visuals:
- Campa Cola: JioMart product image
- Campa Lemon: Basket Deliveries product image
- Campa Orange: BigBasket product image
- Campa Jeera Up: LNR Mills / QuickSell product image

Food photographs in `assets/images/products/` are original generated illustrative food photography, not photographs claimed to be from the shop.


## Shop location and timings
- Address: G-21, Westgate Signature, Undera, Gujarat
- Hours: Every day, 10:00 AM to 10:00 PM
- The website includes a Google Maps directions link.

## Campa product photos
The four Campa bottle photos are loaded from external image-hosting/product catalogue URLs. An internet connection is required for these photos; third-party hosts may change or block direct image access. The Vadapav photos and shop banner are included locally in this ZIP.
