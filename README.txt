UPDATE — COMPACT PRODUCT CARDS
--------------------------------
The complete product cards are now smaller on desktop, not only the photos.
All three cards (image, title, description and button) fit much better inside one screen.
Product photographs use object-fit: contain, so their edges are not cropped.

UCAK STORE BILINGUAL WEBSITE
============================

LANGUAGES
- Indonesian (ID)
- English (EN)
- Visitors can switch language instantly from the ID / EN button in the header.
- The selected language is remembered in the browser.

FILES
- index.html
- css/style.css
- js/script.js
- assets/images/logo-ucak.png
- assets/images/hero-products.webp
- assets/images/hero-products.jpg
- assets/images/favicon.png

HOW TO OPEN
1. Extract the ZIP file.
2. Open index.html in Chrome, Edge, Firefox, or Safari.

HOW TO EDIT LINKS
- Instagram: search for "instagram.com/ucakstore.id" inside index.html.
- WhatsApp: open js/script.js and add the number to the whatsappNumber variable.
  Use country code without + or spaces, for example: 6281234567890
- Shopee: replace href="#produk" on the main Shop Now button with your real Shopee URL.

HOW TO EDIT TRANSLATIONS
Open js/script.js. All Indonesian and English text is stored inside the translations object under "id" and "en".

HOW TO PUBLISH
Upload the entire folder to your hosting account, Netlify, Vercel, GitHub Pages, or cPanel public_html folder.

The website is responsive for desktop, tablet, and mobile.


PRODUCT IMAGES
--------------
The Products section now uses the three supplied UCAK product photos.
Optimized WebP and JPG versions are stored in assets/images/.
The browser automatically uses WebP when supported and JPG as a fallback.


UPDATE: Product photos now use object-fit: contain and a 94% scale so the complete image remains visible without cropping.
