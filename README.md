# Alberto Watch Company — Frontend Website (Aptech eProject)

A responsive, monochrome luxury watch e-commerce and horological services website built strictly with **HTML5**, **CSS3**, **Bootstrap 5**, **Vanilla JavaScript**, and **JSON**.

## Folder Structure

```text
├── index.html
├── products.html
├── technology.html
├── store-locator.html
├── support.html
├── gallery.html
├── about.html
├── contact.html
├── sitemap.html
└── assets/
    ├── css/
    │   ├── style.css
    │   ├── responsive.css
    │   └── animations.css
    ├── js/
    │   ├── main.js
    │   ├── products.js
    │   ├── gallery.js
    │   ├── location.js
    │   └── contact.js
    ├── data/
    │   ├── products.json
    │   └── categories.json
    └── images/
        ├── logo/
        ├── watches/
        ├── banners/
        └── gallery/
```

## Key Features Implemented

- **Strict Black & White Luxury Design**: Pure `#FFFFFF` canvas, `#111111` typography, serif headings (`Cormorant Garamond`), sans-serif body (`Plus Jakarta Sans`), and hairline borders.
- **Dynamic JSON Product Catalog (`products.html`)**: Loads from `assets/data/products.json` and `assets/data/categories.json` with Category filtering (`Luxury Watches`, `Vintage Watches`, `Smart Watches`), Brand filtering (`Rolex`, `Alberto Collection`, `Citizen Eco-Drive`, `Bulova`, `Michael Kors`), keyword search, Bootstrap 5 Product Detail Modals, and an editable PKR Complete Watch Price List.
- **Visitor Counter (`assets/js/main.js`)**: Browser-based demonstration counter stored in `localStorage` displayed in the top-right header beside the navigation.
- **Live Scrolling Ticker (`assets/js/main.js`)**: Continuously scrolling bottom ticker displaying live date, time, and HTML5 Geolocation coordinates (or `"Location unavailable"` if denied).
- **Watch Technology Guide (`technology.html`)**: Detailed breakdown of Automatic Movement, Quartz Movement, Citizen Eco-Drive Technology, and Smart Watch Technology.
- **Store Locator (`store-locator.html`)**: Sample boutique cards with city filtering, optional geolocation distance calculation, and Google Maps directions links.
- **Support & FAQ (`support.html`)**: Repair services, appraisal services, product assistance, and Bootstrap accordion FAQ.
- **Gallery & Lightbox (`gallery.html`)**: Filterable watch photography grid with keyboard-accessible JavaScript lightbox (`Previous`, `Next`, `Close`).
- **Contact Form (`contact.html`)**: Client-side JavaScript validation storing submitted demo enquiries in `localStorage`.

## Running Locally

Because `fetch()` is used to load `assets/data/products.json` and `assets/data/categories.json`, serve the project over HTTP/HTTPS rather than opening `file://` directly:

- **Option 1 (Vite Dev Server)**:
  ```bash
  npm install
  npm run dev
  ```
- **Option 2 (VS Code Live Server or Python HTTP Server)**:
  ```bash
  python3 -m http.server 3000
  ```
  Then visit `http://localhost:3000`.
