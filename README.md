# 🐟 UCAK Store — Bilingual Premium Website

[![GitHub repo](https://img.shields.io/badge/GitHub-ucak--store-181717?style=for-the-badge&logo=github)](https://github.com/bigyancodes/ucak-store)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Design-Responsive-brightgreen?style=for-the-badge)](#)

A modern, responsive, bilingual web storefront designed for **UCAK Store** — authentic Indonesian fish crackers (*Kerupuk Ikan*) and *Kemplang* from Palembang. Built with clean semantic HTML, modular modern CSS, and lightweight vanilla JavaScript.

---

## ✨ Features

- **🌐 Instant Bilingual Toggle (ID / EN)**: Seamlessly switch between Indonesian and English without page reload. Remembers language choice using `localStorage`.
- **📱 Fully Responsive & Mobile-First**: Tailored layouts for mobile phones, tablets, and desktop displays.
- **🎨 Premium Visual Aesthetic**: Dark-themed luxury color palette, refined typography, and smooth micro-interactions.
- **⚡ Optimized Media Performance**: Utilizes modern `<picture>` tags with WebP format and JPG fallback for fast loading and crisp visuals.
- **💬 Direct WhatsApp & Social Integration**: Pre-configured dynamic WhatsApp order messages and Instagram integration.
- **🎥 Video Showcase Section**: Embedded high-definition video highlight showcasing the authentic preparation and product quality.
- **🔍 Accessibility & SEO Friendly**: Semantic structure, structured heading hierarchy, ARIA labels, and meta tags.

---

## 📁 Project Structure

```text
ucak-store/
├── assets/
│   └── images/               # High-resolution WebP/JPG images, logos, and video
│       ├── about-palembang.*
│       ├── hero-products.*
│       ├── kids.mp4
│       ├── logo-ucak.png
│       ├── product-curly-kemplang.*
│       ├── product-round-classic.*
│       ├── product-round-premium.*
│       └── favicon.png
├── css/
│   └── style.css             # Main stylesheet (design system, components, responsive layout)
├── js/
│   └── script.js            # Language switching, mobile menu, animations, and WhatsApp integration
├── index.html                # Main semantic HTML template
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

---

## ⚙️ Configuration & Customization

### 1. WhatsApp Ordering Number
In `js/script.js`, update the WhatsApp phone number (country code without `+` or spaces):
```javascript
const whatsappNumber = "6281234567890"; // Replace with your WhatsApp business number
```

### 2. Social & E-commerce Links
- **Instagram**: Update the Instagram URL in `index.html` (search for `instagram.com/ucakstore.id`).
- **Shopee / Marketplace**: Update the `href="#produk"` on the hero action button with your marketplace store link.

### 3. Translations
Modify or add new copy in `js/script.js` inside the `translations` object under `id` (Indonesian) and `en` (English).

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

This project is licensed under the [MIT License](LICENSE) or proprietary to UCAK Store.
