# 🐟 UCAK Store — Bilingual Premium Website

[![GitHub repo](https://img.shields.io/badge/GitHub-ucak--store-181717?style=for-the-badge&logo=github)](https://github.com/bigyancodes/ucak-store)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Design-Responsive-brightgreen?style=for-the-badge)](#)

A modern, responsive, bilingual web storefront designed for **UCAK Store** — authentic Indonesian fish crackers (*Kerupuk Ikan*) and *Kemplang* from Palembang. Built with clean semantic HTML, modular modern CSS, and lightweight vanilla JavaScript.

---

## ✨ Features

- **🌐 Instant Bilingual Toggle (ID / EN)**: Seamlessly switch between Indonesian and English without page reload. Remembers language choice using `localStorage`, opens in English for browsers set to English, and supports shareable links such as `index.html?lang=en`.
- **📱 Fully Responsive & Mobile-First**: Tailored layouts for mobile phones, tablets, and desktop displays.
- **🎨 Premium Visual Aesthetic**: Dark-themed luxury color palette, refined typography, and smooth micro-interactions.
- **⚡ Optimized Media Performance**: Utilizes modern `<picture>` tags with WebP format and JPG fallback for fast loading and crisp visuals.
- **💬 Direct WhatsApp & Social Integration**: Pre-configured dynamic WhatsApp order messages and Instagram integration.
- **🔎 Product Photo Viewer**: Tap the magnifier on any product to see its photo full size; browse with the arrow buttons or ← → keys, close with Esc.
- **🖨️ Print-Friendly**: Printing the page gives a clean white product sheet with the products, FAQ and contact number, without buttons, video or forms.
- **❓ FAQ Section**: Bilingual answers about ordering, delivery, price, ingredients, halal status and storage. Built with native `<details>` so it works without JavaScript.
- **📋 Quick Actions**: One-tap copy of the WhatsApp number, a back-to-top button that appears on long scrolls, and a Share button that opens the phone's share sheet (or copies the link on desktop).
- **🧾 WhatsApp Order Form**: Visitors pick a product and quantity, add their name, city and a note, and the site writes the full order message for them in their language. Customers can tick a box to have their name and city remembered on their own device for next time.
- **🎥 Video Showcase Section**: Embedded high-definition video highlight showcasing the authentic preparation and product quality.
- **♿ Keyboard & Screen-Reader Friendly**: Skip-to-content link, visible focus styles, Escape closes the mobile menu, and background content is made inert while the menu is open.
- **🔍 SEO Ready**: Open Graph tags for link previews and `Store` structured data (JSON-LD) for search engines.
- **🛡️ Resilient**: WhatsApp links work even without JavaScript, and the site keeps working when the browser blocks `localStorage`.

---

## 📁 Project Structure

```text
ucak-store/
├── assets/
│   └── images/               # High-resolution WebP/JPG images, logos, and video
│       ├── about-palembang.(webp|jpg)
│       ├── hero-products.(webp|jpg)
│       ├── kids.mp4          # Showcase video (web-optimised, fast start)
│       ├── video-poster.jpg  # Frame shown before the video plays
│       ├── logo-ucak.(webp|png)
│       ├── product-curly-kemplang.(webp|jpg)
│       ├── product-round-classic.(webp|jpg)
│       ├── product-round-premium.(webp|jpg)
│       └── favicon.png
├── css/
│   └── style.css             # Main stylesheet (design system, components, responsive layout)
├── js/
│   ├── order.js             # Order-message helpers (pure functions, unit-tested)
│   └── script.js            # Language switching, mobile menu, animations, and WhatsApp integration
├── tests/
│   └── order.test.mjs       # Unit tests for js/order.js (node --test)
├── scripts/
│   └── check-site.mjs        # Checks translations and file references (no dependencies)
├── .github/workflows/
│   └── site-checks.yml       # Runs the checks on every push and pull request
├── index.html                # Main semantic HTML template
├── 404.html                  # Bilingual "page not found" page
├── site.webmanifest          # App name, icon and colours for "Add to Home Screen"
├── robots.txt                # Lets search engines crawl the site
├── .editorconfig             # Shared editor settings
├── .gitignore                # Git ignore rules
└── README.md                 # Project documentation
```

---

## 🚀 Getting Started

### Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/bigyancodes/ucak-store.git
   cd ucak-store
   ```

2. **Open the project:**
   Simply double-click `index.html` or open it with Live Server in VS Code.

3. **Run the checks (optional, needs Node.js 18+):**
   ```bash
   node scripts/check-site.mjs
   ```
   This confirms every translation key exists in both languages and that every image, video and file the page links to is present. Run the unit tests for the order form with:
   ```bash
   node --test tests/*.test.mjs
   ```
   Both run automatically on GitHub for each push.

---

## ⚙️ Configuration & Customization

### 1. WhatsApp Ordering Number
In `js/script.js`, update the WhatsApp phone number (country code without `+` or spaces):
```javascript
const whatsappNumber = '6281273585117'; // Replace with your WhatsApp business number
```
The `wa.me` links in `index.html` contain the same number as a no-JavaScript fallback, so update them too. The number shown on the page is `whatsappNumberDisplay` in the translations, and the phone number for search engines is `telephone` in the JSON-LD block in `index.html`.

### 2. Social & E-commerce Links
- **Instagram**: Update the Instagram URL in `index.html` (search for `instagram.com/ucakstore.id`).
- **Shopee / Marketplace**: Update the `href="#produk"` on the hero action button with your marketplace store link.

### 3. Translations
Modify or add new copy in `js/script.js` inside the `translations` object under `id` (Indonesian) and `en` (English). Every key must exist in both languages. Elements are linked to keys with these attributes:

| Attribute | Updates |
|-----------|---------|
| `data-i18n` | Text content |
| `data-i18n-html` | HTML content (used for headings with `<br>` / `<em>`) |
| `data-i18n-aria` | `aria-label` |
| `data-i18n-alt` | Image `alt` text |
| `data-wa-msg` | Pre-filled WhatsApp message for that button |

### 4. Link Previews (Open Graph)
Once the site has a public address, add an absolute `og:image` URL in the `<head>` of `index.html` (a commented example is already there) so WhatsApp, Facebook and others show a picture in link previews.

### 5. Cache Busting
After changing `css/style.css` or `js/script.js`, bump the `?v=` number on their `<link>` / `<script>` tags in `index.html` so returning visitors get the new files.

---

## 🌐 Deployment

This website is static and can be deployed directly to:
- **GitHub Pages**: Go to **Settings** > **Pages** > Select branch `main` and folder `/ (root)` > Save.
- **Vercel**: Import the repository and deploy with zero configuration.
- **Netlify**: Drag and drop the folder or connect your GitHub repository.

---

## 👤 Author

- **GitHub**: [@bigyancodes](https://github.com/bigyancodes)

---

## 📄 License

No licence file is included yet. Add a `LICENSE` file (for example MIT) to state how others may use this code; until then, default copyright applies.
